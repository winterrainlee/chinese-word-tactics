"""375x812 browser smoke for the inn room and Chapter 1 finale handoff."""
import http.server
import json
import os
from pathlib import Path
import threading
from itertools import combinations
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(os.environ.get('TEST_OUTPUT', '/tmp/chinese-word-tactics-ux'))
OUT.mkdir(parents=True, exist_ok=True)

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
    def translate_path(self, request_path):
        request_path = request_path.split('?', 1)[0]
        prefix = '/chinese-word-tactics/'
        if not request_path.startswith(prefix): return str(ROOT / '__missing__')
        return str(ROOT / request_path[len(prefix):])

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/chinese-word-tactics/'

try:
    with sync_playwright() as pw:
        executable = os.environ.get('CHROMIUM_PATH')
        launch = {'args': ['--no-sandbox']}
        if executable: launch['executable_path'] = executable
        browser = pw.chromium.launch(**launch)

        context = browser.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        page = context.new_page()
        page.set_default_timeout(5000)
        errors, missing, requests = [], [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda response: missing.append(response.url) if response.status >= 400 and 'favicon' not in response.url else None)
        page.on('request', lambda request: requests.append(request.url))

        page.goto(url)
        page.wait_for_function('!!window.GameFlow && !!window.TacticalGame && !!window.WorldInn')

        # Warm the room only after an explicit inn interaction helper is called.
        page.evaluate('WorldInn.preloadRoomBackground()')
        # C room preloads its fixed background, then mounts independent furniture layers.
        assert page.evaluate('!!window.InnRoomScene')
        assert not any('/images/inn/room-v0.2/' in item for item in requests), requests

        before_open_count = len(requests)
        page.evaluate('WorldInn.openRoom()')
        page.locator('#innRoomView').wait_for(state='visible')
        page.wait_for_function('document.querySelector("#innRoomBackdrop")?.dataset.loaded === "true"')
        page.wait_for_function('document.querySelector("#innRoomHotspots")?.dataset.loaded === "true"')

        # C room adds four real furniture sprites without requesting the retired room.
        assert page.locator('#innRoomLayers img[data-object-id]').count() == 4
        assert not any('/images/inn/room-v0.2/' in item for item in requests[before_open_count:]), requests
        assert page.locator('#innRoomBackdrop').is_visible()
        assert page.locator('#innRoomHotspots [data-word]').count() == 4
        assert page.locator('#innRoomHotspots [data-action="leave-room"]').count() == 1
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

        room_menu = page.locator('#innRoomMenu')
        room_menu_box = room_menu.bounding_box()
        assert room_menu_box['width'] >= 44 and room_menu_box['height'] >= 44, room_menu_box
        room_menu.focus()
        room_menu.click()
        assert page.locator('#sheet h2').inner_text() == '여행 메뉴'
        assert page.locator('.flowTravelMenu button').all_inner_texts() == [
            '여행 시작', '월드맵 · 숲을 빠져나오면 열려', '여정 · 여행을 시작하면 열려',
            '단어장 · 단어를 만나면 열려', '읽기 연습', '설정 · 저장과 복원', '첫 화면'
        ]
        page.locator('#flowMenuClose').click()
        page.wait_for_function("document.activeElement?.id === 'innRoomMenu'")

        scene = page.locator('#innRoomScene').evaluate('(el)=>el.getBoundingClientRect().toJSON()')
        assert scene['width'] <= 375 and scene['height'] > 400, scene

        page.locator('#hotspot-bed').click()
        assert not page.locator('#sheet').is_visible()
        assert page.locator('#innRoomView .innWord').inner_text() == '床'
        assert '침대' in page.locator('#innRoomView .innInfo').inner_text()
        assert page.locator('#innRoomView .innNote').inner_text().strip() != ''
        assert '여관 방에서 발견한 생활 단어' not in page.locator('#sheet').inner_text()

        # Desk shows word + note + 44px shortcut into Reader, and Back returns to the room.
        page.locator('#hotspot-desk').click()
        assert not page.locator('#sheet').is_visible()
        assert page.locator('#innRoomView .innWord').inner_text() == '桌子'
        assert 'ㄓㄨㄛ ㄗ˙' in page.locator('#innRoomView .innPronunciation').inner_text()
        assert page.locator('#innRoomView .innNote').inner_text().strip() != ''
        desk_reader = page.locator('#innDeskReader')
        desk_reader.wait_for(state='visible')
        assert desk_reader.inner_text() == '책상에서 글 읽기'
        desk_reader_box = desk_reader.bounding_box()
        assert desk_reader_box['height'] >= 44 and desk_reader_box['width'] >= 44, desk_reader_box
        desk_reader.click()
        page.locator('#readerView').wait_for(state='visible')
        page.locator('#readerBack').click()
        page.locator('#innRoomView').wait_for(state='visible')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')


        page.screenshot(path=str(OUT / 'ux-inn-room-375x812.png'), full_page=True)
        assert not errors, errors
        assert not missing, missing
        context.close()

        # C06: all three completed routes make the inn the next explicit destination.
        finale_progress = {
            'seenStories': ['gate-after-convoy', 'workshop-finale', 'market-after-m8'],
            'completedStages': ['stage-5'],
            'completedMilestones': ['gate-core', 'workshop-core', 'market-core', 'inn-unlocked'],
            'acknowledgedNodes': [],
            'stageOutcomes': {},
            'lastLocation': {'view': 'world'}
        }
        finale_context = browser.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        finale_context.add_init_script(
            "localStorage.setItem('chinese-word-tactics-journey-v1', JSON.stringify(%s));" % json.dumps(finale_progress, ensure_ascii=False)
        )
        finale_page = finale_context.new_page()
        finale_errors, finale_missing = [], []
        finale_page.on('pageerror', lambda error: finale_errors.append(str(error)))
        finale_page.on('response', lambda response: finale_missing.append(response.url) if response.status >= 400 and 'favicon' not in response.url else None)
        finale_page.goto(url)
        finale_page.wait_for_function('!!window.GameFlow && !!window.WorldInn && !!window.Chapter1Finale')
        finale_page.evaluate('GameFlow.showWorld()')

        finale_page.locator('#worldContinue').wait_for(state='visible')
        assert finale_page.locator('#worldContinue').inner_text() == '여관으로 돌아가기'
        finale_page.locator('.worldInnMarker').click()
        finale_page.locator('#worldInnEnter').click()
        finale_page.locator('#innRoomView').wait_for(state='visible')
        finale_page.locator('#innRoomHotspots [data-action="leave-room"]').click()
        finale_page.locator('#innLobbyView').wait_for(state='visible')
        keeper_target = finale_page.locator('#innLobbyTargets [data-interaction="keeper"]')
        keeper_target.wait_for(state='visible')
        assert keeper_target.locator('.innKeeperNotice').count() == 1
        keeper_target.click()
        sheet_text = finale_page.locator('#sheet').inner_text()
        assert '돌아와서 할 이야기가 생겼다' in sheet_text
        assert '여관 주인에게 아직 이야기하지 않았다' in sheet_text
        assert finale_page.locator('#chapter1FinaleEnter').inner_text() == '이야기하기'

        finale_page.locator('#chapter1FinaleEnter').click()
        finale_page.locator('#storyView').wait_for(state='visible')
        assert finale_page.locator('#storyTitle').inner_text() == '돌아와서 할 이야기'
        for _ in range(7): finale_page.locator('#storyNext').click()
        assert finale_page.locator('#storyTitle').inner_text() == '돌아올 곳'
        for _ in range(7): finale_page.locator('#storyNext').click()

        finale_page.locator('#innRoomView').wait_for(state='visible')
        finale_page.wait_for_function("JSON.parse(localStorage.getItem('chinese-word-tactics-journey-v1')).completedMilestones.includes('chapter1-complete')")
        saved = finale_page.evaluate("JSON.parse(localStorage.getItem('chinese-word-tactics-journey-v1'))")
        assert 'chapter1-room-finale' in saved['seenStories']
        assert 'chapter1-complete' in saved['completedMilestones']
        assert finale_page.evaluate('Chapter1Finale.isReady()') is False
        finale_page.screenshot(path=str(OUT / 'ux-chapter1-finale-room-375x812.png'), full_page=True)
        assert not finale_errors, finale_errors
        assert not finale_missing, finale_missing
        finale_context.close()

        # Academic Tower reward: the observation card should appear as a paper keepsake on the desk.
        tower_progress = {
            'seenStories': ['academic-tower-turn-result'],
            'completedStages': ['academic-tower-turn-05-synthesis'],
            'completedMilestones': ['academic-tower-turn-foundation', 'inn-unlocked'],
            'acknowledgedNodes': [],
            'stageOutcomes': {},
            'lastLocation': {'view': 'world'}
        }
        tower_context = browser.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        tower_context.add_init_script(
            "localStorage.setItem('chinese-word-tactics-journey-v1', JSON.stringify(%s));" % json.dumps(tower_progress, ensure_ascii=False)
        )
        tower_page = tower_context.new_page()
        tower_errors = []
        tower_page.on('pageerror', lambda error: tower_errors.append(str(error)))
        tower_page.goto(url)
        tower_page.wait_for_function('!!window.WorldInn && !!window.InnKeepsakes')
        tower_page.evaluate('WorldInn.openRoom()')
        tower_page.locator('#innRoomView').wait_for(state='visible')
        card = tower_page.locator('[data-keepsake-id="observation-card"]')
        card.wait_for(state='visible')
        assert card.get_attribute('aria-label') == '觀察卡, 관찰 카드'
        card.click()
        sheet_text = tower_page.locator('#innRoomView .innInfo').inner_text()
        assert '觀察卡' in sheet_text and '관찰 카드' in sheet_text and 'ㄍㄨㄢ ㄔㄚˊ ㄎㄚˇ' in sheet_text

        tower_page.screenshot(path=str(OUT / 'ux-inn-observation-card-375x812.png'), full_page=True)
        assert not tower_errors, tower_errors
        tower_context.close()

        # Chapter 2 complete: sunny lobby (rain cleared), ruby dialogue when pronunciation enabled,
        # lobby object Zhuyin, and 路程回執 keepsake beside 觀察卡 without overlap or desk blocking.
        ch2_progress = {
            'innVisited': True,
            'seenStories': [
                'gate-after-route', 'gate-after-convoy', 'workshop-finale',
                'chapter1-room-finale', 'chapter2-rain-opening', 'first-free-quest-accepted',
                'first-free-quest-report', 'quest-board-installed',
                'academic-tower-turn-result', 'chapter2-council-first-result',
                'chapter2-council-inn-report', 'chapter2-council-joint-result',
                'chapter2-inn-departure-prep', 'chapter2-border-departure-result'
            ],
            'completedStages': ['stage-5', 'first-free-quest-mushrooms', 'border-stage-02-departure'],
            'completedMilestones': [
                'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed',
                'first-free-quest-complete', 'quest-board-unlocked', 'chapter2-complete'
            ],
            'acknowledgedNodes': [],
            'stageOutcomes': {'gate-stage-3': {'viaIds': ['west-post', 'east-post']}},
            'lastLocation': {'view': 'world'}
        }
        ch2_context = browser.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        ch2_context.add_init_script(
            "localStorage.setItem('chinese-word-tactics-journey-v1', JSON.stringify(%s));"
            "localStorage.setItem('chinese-word-tactics-preferences-v1', JSON.stringify({showPronunciation: true}));"
            % json.dumps(ch2_progress, ensure_ascii=False)
        )
        ch2_page = ch2_context.new_page()
        ch2_errors, ch2_missing = [], []
        ch2_page.on('pageerror', lambda error: ch2_errors.append(str(error)))
        ch2_page.on('response', lambda response: ch2_missing.append(response.url) if response.status >= 400 and 'favicon' not in response.url else None)
        ch2_page.goto(url)
        ch2_page.wait_for_function('!!window.WorldInn && !!window.InnLobby && !!window.InnKeepsakes')

        ch2_page.evaluate('InnLobby.open()')
        ch2_page.locator('#innLobbyView').wait_for(state='visible')
        ch2_page.wait_for_function("document.querySelector('#innLobbyTargets [data-interaction=\"keeper\"]') !== null")
        assert ch2_page.locator('#innLobbyScene').get_attribute('data-state')[1] == '0'
        assert ch2_page.locator('#innLobbyLayers img[data-object-id="inn.lobby.rain.water"]').count() == 0
        assert ch2_page.locator('#innLobbyLayers img[data-object-id="inn.lobby.rain.belongings"]').count() == 0
        assert ch2_page.locator('#innLobbyTargets [data-interaction="keeper"] .innKeeperNotice').count() == 0

        # Lobby object Zhuyin
        ch2_page.locator('#innLobbyMenu[data-flow-menu]').click()
        ch2_page.locator('#flowMenuClose').click()
        ch2_page.locator('#innLobbyTargets [data-interaction="table"]').click()
        assert ch2_page.locator('#innLobbyView .innWord').inner_text() == '餐桌'
        assert ch2_page.locator('#innLobbyView .innPronunciation').inner_text() == 'ㄘㄢ ㄓㄨㄛ'

        # Chapter 2 complete sunny dialogue with ruby Zhuyin + toggleable Korean meaning
        ch2_page.locator('#innLobbyTargets [data-interaction="keeper"]').click()
        dialogue_el = ch2_page.locator('#innLobbyView .innDialogue')
        assert dialogue_el.get_attribute('data-pronunciation') == 'true'
        assert dialogue_el.locator('ruby').count() > 20
        assert '大城' in (dialogue_el.get_attribute('aria-label') or '')
        assert ch2_page.locator('#innLobbyView .innMeaning').is_hidden()
        ch2_page.locator('#innLobbyView .innTranslation').click()
        assert ch2_page.locator('#innLobbyView .innMeaning').is_visible()
        ch2_page.screenshot(path=str(OUT / 'ux-inn-ch2-lobby-375x812.png'), full_page=True)

        # Room keepsakes: both 路程回執 and 觀察卡 on desk with no overlap, desk still tappable
        ch2_page.locator('#innLobbyTargets [data-interaction="stairs"]').click()
        ch2_page.locator('#innRoomView').wait_for(state='visible')
        receipt = ch2_page.locator('[data-keepsake-id="journey-receipt"]')
        obs = ch2_page.locator('[data-keepsake-id="observation-card"]')
        receipt.wait_for(state='visible')
        obs.wait_for(state='visible')
        for width, height in [(360, 640), (375, 640), (375, 812)]:
            ch2_page.set_viewport_size({'width': width, 'height': height})
            items = ch2_page.locator('#innRoomView [data-keepsake-id]:visible').all()
            assert len(items) == 6
            boxes = [item.bounding_box() for item in items]
            for box in boxes:
                assert min(box['width'], box['height']) >= 44, box
            for a, b in combinations(boxes, 2):
                gap = max(abs(a[axis] - b[axis]) - 44 for axis in ('x', 'y'))
                assert gap >= 8, (width, height, a, b)
            ch2_page.locator('#hotspot-desk').click()
            action = ch2_page.locator('#innDeskReader').bounding_box()
            assert action['y'] + action['height'] <= height, (width, height, action)
        receipt.click()
        receipt_text = ch2_page.locator('#innRoomView .innInfo').inner_text()
        assert '路程回執' in receipt_text and 'ㄌㄨˋ ㄔㄥˊ ㄏㄨㄟˊ ㄓˊ' in receipt_text and '여정 확인증' in receipt_text
        ch2_page.screenshot(path=str(OUT / 'ux-inn-ch2-room-375x812.png'), full_page=True)
        ch2_page.locator('#hotspot-desk').click()
        assert ch2_page.locator('#innRoomView .innWord').inner_text() == '桌子'
        assert ch2_page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not ch2_errors, ch2_errors
        assert not ch2_missing, ch2_missing
        ch2_context.close()

        browser.close()
finally:
    server.shutdown()

print(f'PASS: inn room + Chapter 1 finale + Academic Tower observation card smoke. Screenshots: {OUT / "ux-inn-room-375x812.png"}, {OUT / "ux-chapter1-finale-room-375x812.png"}, {OUT / "ux-inn-observation-card-375x812.png"}')
