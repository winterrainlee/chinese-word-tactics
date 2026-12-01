"""375x812 browser smoke for C08: first innkeeper request → northern forest → report → quest board."""
import http.server
import json
import os
from pathlib import Path
import threading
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
KEY = 'chinese-word-tactics-journey-v1'


def finish_story(page, max_clicks=20):
    for _ in range(max_clicks):
        if not page.locator('#storyView').is_visible():
            return
        page.locator('#storyNext').click()
    raise AssertionError('story did not finish')


def click_cell(page, row, col, cols=7):
    page.locator('#grid .cell').nth(row * cols + col).click()


try:
    with sync_playwright() as pw:
        executable = os.environ.get('CHROMIUM_PATH')
        launch = {'args': ['--no-sandbox']}
        if executable: launch['executable_path'] = executable
        browser = pw.chromium.launch(**launch)

        seed = {
            'seenStories': [
                'gate-after-convoy', 'workshop-finale', 'market-after-m8',
                'chapter1-inn-convergence', 'chapter1-room-finale', 'chapter2-rain-opening'
            ],
            'completedStages': ['stage-5'] +
                [f'gate-stage-{index}' for index in range(1, 8)] +
                [f'workshop-stage-{index}' for index in range(1, 8)] +
                [f'market-stage-{index}' for index in range(1, 9)],
            'completedMilestones': [
                'inn-unlocked', 'gate-core', 'workshop-core', 'market-core', 'chapter1-complete',
                'chapter2-rain-passed'
            ],
            'acknowledgedNodes': [],
            'stageOutcomes': {},
            'lastLocation': {'view': 'world'}
        }

        context = browser.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        context.add_init_script(
            "localStorage.setItem('%s', JSON.stringify(%s));" % (KEY, json.dumps(seed, ensure_ascii=False))
        )
        page = context.new_page()
        page.set_default_timeout(6000)
        errors, missing = [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda response: missing.append(response.url) if response.status >= 400 and 'favicon' not in response.url else None)

        page.goto(url)
        page.wait_for_function('!!window.GameFlow && !!window.WorldInn && !!window.FirstFreeQuest')
        page.evaluate('GameFlow.showWorld()')
        page.locator('.worldInnMarker').wait_for(state='visible')

        # Before the innkeeper asks, the northern forest is only map scenery: no quest marker yet.
        assert page.locator('.worldForestQuestMarker').count() == 0
        campaign_before_acceptance = page.evaluate("JourneyProgress.recommendedNode(GameFlow.progress())?.nodeId || null")
        page.evaluate('GameFlow.showJourney()')
        page.locator('#journeyView').wait_for(state='visible')
        assert page.locator('.journeyChapter[data-chapter-id="waterway-side-quests"]').count() == 0
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

        # The request can be postponed without changing progress or installing a marker.
        # Returning to the visited inn enters the lobby directly in 1 tap.
        page.locator('.worldInnMarker').click()
        page.locator('#innLobbyView').wait_for(state='visible')
        page.locator('#innLobbyTargets [data-interaction="keeper"]').click()
        assert page.locator('#sheet h2').inner_text() == '여관 주인의 부탁'
        assert page.locator('#firstQuestOfferKo').is_hidden()
        page.locator('#firstQuestOfferMeaning').click()
        assert page.locator('#firstQuestOfferKo').is_visible()
        page.locator('#firstQuestLater').click()
        assert page.locator('#scrim').evaluate('(el)=>!el.classList.contains("open")')
        assert page.evaluate("!GameFlow.progress().seenStories.includes('first-free-quest-accepted')")
        assert page.locator('.worldForestQuestMarker').count() == 0

        # Return to the same keeper in the lobby; postponing must not erase the request.
        page.locator('#innLobbyTargets [data-interaction="keeper"]').click()
        page.locator('#firstQuestAccept').click()
        page.locator('#storyView').wait_for(state='visible')
        assert page.locator('#storyTitle').inner_text() == '북쪽 숲으로'
        accepted_zh, accepted_ko = [], []
        for _ in range(20):
            if not page.locator('#storyView').is_visible():
                break
            accepted_zh.append(page.locator('#storyZh').inner_text())
            accepted_ko.append(page.locator('#storyKo').text_content())
            page.locator('#storyNext').click()
        else:
            raise AssertionError('acceptance story did not finish')
        accepted_zh = ' '.join(accepted_zh)
        accepted_ko = ' '.join(accepted_ko)
        assert '三溪鎮' in accepted_zh and '走過那裡' in accepted_zh and '只是沿著路走' in accepted_zh
        assert '물길마을에 올 때' in accepted_ko and '길만 따라' in accepted_ko

        # Acceptance reveals the already illustrated northern forest as a playable destination.
        page.locator('#worldView').wait_for(state='visible')
        marker = page.locator('.worldForestQuestMarker')
        marker.wait_for(state='visible')
        assert '북쪽 숲' in marker.inner_text()
        assert '北邊森林' in marker.inner_text()
        box = marker.evaluate('(el)=>el.getBoundingClientRect().toJSON()')
        world = page.locator('#worldRegions').evaluate('(el)=>el.getBoundingClientRect().toJSON()')
        marker_center_x = box['x'] + box['width'] / 2
        marker_center_y = box['y'] + box['height'] / 2
        x_ratio = (marker_center_x - world['x']) / world['width']
        y_ratio = (marker_center_y - world['y']) / world['height']
        assert abs(x_ratio - 0.575) < 0.02, (x_ratio, box, world)
        assert abs(y_ratio - 0.285) < 0.02, (y_ratio, box, world)
        for region_marker in page.locator('.regionCard').all():
            region_id = region_marker.get_attribute('data-region-id')
            region = region_marker.evaluate('(el)=>el.getBoundingClientRect().toJSON()')
            overlaps = not (
                box['right'] <= region['left'] or box['left'] >= region['right'] or
                box['bottom'] <= region['top'] or box['top'] >= region['bottom']
            )
            assert not overlaps, (region_id, box, region)
        assert page.evaluate("GameFlow.progress().seenStories.includes('first-free-quest-accepted')")
        page.screenshot(path=str(OUT / 'ux-c08-north-forest-marker-375x812.png'), full_page=True)

        # Accepted requests appear under a reusable place without taking over the campaign recommendation.
        assert page.evaluate("JourneyProgress.recommendedNode(GameFlow.progress())?.nodeId || null") == campaign_before_acceptance
        page.evaluate('GameFlow.showJourney()')
        page.locator('#journeyView').wait_for(state='visible')
        page.evaluate('''() => {
          for (const selector of [
            '.journeyChapter[data-chapter-id="waterway-side-quests"]',
            '.journeyRegion[data-journey-region-id="north-forest"]',
            '.journeyQuest[data-journey-quest-id="north-forest-mushrooms"]'
          ]) document.querySelector(selector).open = true;
          document.querySelector('.journeyNode[data-quest-current="true"]')?.scrollIntoView({block:'center'});
        }''')
        collection = page.locator('.journeyChapter[data-chapter-id="waterway-side-quests"]')
        forest_journey = collection.locator('.journeyRegion[data-journey-region-id="north-forest"]')
        mushroom_quest = forest_journey.locator('.journeyQuest[data-journey-quest-id="north-forest-mushrooms"]')
        assert collection.locator(':scope > .journeyChapterSummary .journeyChapterTitle').inner_text() == '자유 의뢰 · 물길마을 주변'
        assert forest_journey.locator(':scope > .journeyRegionSummary').inner_text().startswith('북쪽 숲')
        assert '北邊森林' in forest_journey.locator(':scope > .journeyRegionSummary').inner_text()
        assert '북쪽 숲의 버섯' in mushroom_quest.locator(':scope > .journeyQuestSummary').inner_text()
        assert '진행 중' in mushroom_quest.locator(':scope > .journeyQuestSummary').inner_text()
        active_quest_node = mushroom_quest.locator('.journeyNode[data-quest-current="true"]')
        assert active_quest_node.get_attribute('data-node-id') == 'stage:first-free-quest-forest'
        assert active_quest_node.is_enabled()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(OUT / 'ux-c08-journey-active-quest-375x812.png'))
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

        marker.click()
        assert page.locator('#sheet h2').inner_text() == '북쪽 숲'
        page.locator('#northForestGo').click()
        page.locator('#tutorialView').wait_for(state='visible')
        assert page.locator('#stageTitle').inner_text() == '북쪽 숲의 버섯'
        assert page.evaluate("current().id === 'first-free-quest-forest'")
        assert page.locator('#grid .cell').count() == 49
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert '늑대' not in page.locator('#tutorialView').inner_text()
        assert '野狼' not in page.locator('#tutorialView').inner_text()
        assert page.locator('#inspectBtn').is_hidden()
        assert page.locator('#ruleLine').evaluate('(el) => getComputedStyle(el).display') == 'none'
        assert page.locator('#ruleLine').get_attribute('class') == 'ruleline'
        assert '필요한 버섯의 數量' not in page.locator('.goalbox').inner_text()
        page.screenshot(path=str(OUT / 'ux-c08-forest-entry-375x812.png'), full_page=True)

        # Reused words keep shared pronunciation/meaning while C08 supplies its own example and stage rule.
        card_text = []
        for word in ('範圍', '數量', '不足', '足夠', '獲得', '退出'):
            expected = page.evaluate("""word => ({
                base: { p: WORDS[word].p, k: WORDS[word].k },
                context: current().wordContext[word]
            })""", word)
            page.locator('#words .wordbtn').filter(has_text=word).click()
            assert page.locator('#sheet .pinyin').inner_text() == expected['base']['p']
            assert page.locator('#sheet .meaning').inner_text() == expected['base']['k']
            assert page.locator('#sheet .example').inner_text() == expected['context']['ex']
            assert expected['context']['rule'] in page.locator('#sheet .gamerule').inner_text()
            card_text.append(page.locator('#sheet').inner_text())
            page.locator('#sheet .sheetactions button').click()
        card_text = '\n'.join(card_text)
        assert '鐘聲' not in card_text and '종소리' not in card_text
        assert '繩子' not in card_text and '밧줄' not in card_text and '交換' not in card_text
        assert '關口' not in card_text and '관문' not in card_text

        # Select the boy and approach B. Its contextual inspection remains available after the first look.
        click_cell(page, 5, 3)
        click_cell(page, 4, 3)
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '버섯 살펴보기'
        assert page.locator('#inspectBtn').is_enabled()
        page.locator('#inspectBtn').click()
        gray_status = page.locator('#status').text_content()
        assert '灰帽菇 ×1' in gray_status
        assert '月白菇와 다른 버섯' in gray_status
        assert '늑대' not in gray_status and '野狼' not in gray_status
        gray_state = page.evaluate('JSON.stringify(state)')
        gray_history = page.evaluate('history.length')
        gray_progress = page.evaluate('JSON.stringify(GameFlow.progress())')
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '버섯 살펴보기'
        assert page.locator('#inspectBtn').is_enabled()
        page.locator('#inspectBtn').click()
        assert '灰帽菇 ×1' in page.locator('#status').text_content()
        assert page.evaluate('JSON.stringify(state)') == gray_state
        assert page.evaluate('history.length') == gray_history
        assert page.evaluate('JSON.stringify(GameFlow.progress())') == gray_progress

        # Target patches still switch from inspection to collection after their first look.
        for row, col in [(4,2), (3,2), (2,2), (1,2)]: click_cell(page, row, col)
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '버섯 살펴보기'
        page.locator('#inspectBtn').click()
        assert '月白菇' in page.locator('#status').inner_text()
        assert '×2' in page.locator('#status').inner_text()
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '월백버섯 챙기기'
        page.locator('#inspectBtn').click()
        assert page.evaluate('state.forestCount') == 2
        assert '不足' in page.locator('#status').inner_text()

        # Cross to the second target patch C, inspect it, and reach the requested total of three.
        for row, col in [(1,3), (1,4)]: click_cell(page, row, col)
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '버섯 살펴보기'
        page.locator('#inspectBtn').click()
        assert '月白菇' in page.locator('#status').inner_text()
        assert '×1' in page.locator('#status').inner_text()
        assert page.locator('#inspectBtn').is_visible()
        assert page.locator('#inspectBtn').inner_text() == '월백버섯 챙기기'
        page.locator('#inspectBtn').click()
        assert page.evaluate('state.forestCount') == 3
        assert '足夠' in page.locator('#status').inner_text()
        assert page.locator('.wordbtn.done').filter(has_text='足夠').count() == 1
        assert page.locator('#ruleLine').evaluate('(el) => getComputedStyle(el).display') == 'none'

        # The quest is not complete until the boy exits the forest.
        assert page.evaluate("!GameFlow.progress().completedStages.includes('first-free-quest-forest')")
        for row, col in [(2,4), (3,4), (4,4), (5,4), (5,3), (6,3)]: click_cell(page, row, col)
        page.locator('#flowNext').wait_for(state='visible')
        page.screenshot(path=str(OUT / 'ux-c08-forest-complete-375x812.png'), full_page=True)
        page.locator('#flowNext').click()

        # Stage completion returns to the world. The inn now becomes the report destination.
        page.locator('#worldView').wait_for(state='visible')
        assert page.evaluate("GameFlow.progress().completedStages.includes('first-free-quest-forest')")
        assert page.locator('.worldForestQuestMarker.completed').count() == 1
        page.locator('.worldInnMarker').click()
        page.locator('#innLobbyView').wait_for(state='visible')
        page.locator('#innLobbyTargets [data-interaction="keeper"]').click()
        assert page.locator('#firstQuestReport').is_visible()
        assert page.locator('#firstQuestReportKo').is_hidden()
        page.locator('#firstQuestReport').click()

        # Reporting flows directly into the small board-installation scene.
        page.locator('#storyView').wait_for(state='visible')
        assert page.locator('#storyTitle').inner_text() == '버섯을 가져오다'
        while page.locator('#storyView').is_visible() and page.locator('#storyTitle').inner_text() == '버섯을 가져오다':
            page.locator('#storyNext').click()
        assert page.locator('#storyTitle').inner_text() == '부탁을 적어 두는 곳'
        finish_story(page)

        page.locator('#worldView').wait_for(state='visible')
        saved = page.evaluate("JSON.parse(localStorage.getItem('%s'))" % KEY)
        assert 'first-free-quest-completed' in saved['completedMilestones']
        assert 'quest-board-unlocked' in saved['completedMilestones']
        assert 'first-free-quest-report' in saved['seenStories']
        assert 'quest-board-installed' in saved['seenStories']

        # With 0 active forest quests, tapping the North Forest marker goes directly to practice in 1 tap.
        page.locator('.worldForestQuestMarker').click()
        page.locator('#journeyView').wait_for(state='visible')
        assert page.locator('.journeyRegion[data-journey-region-id="north-forest"]').is_visible()
        page.locator('[data-journey-filter="all"]').click()
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

        # The board becomes a real scene object after reporting, not a button in the map sheet.
        page.locator('.worldInnMarker').click()
        page.locator('#innLobbyView').wait_for(state='visible')
        board_target = page.locator('#innLobbyTargets [data-interaction="board"]')
        board_target.wait_for(state='visible')
        assert page.evaluate('InnLobby.stateFor().board')
        page.screenshot(path=str(OUT / 'ux-c08-inn-summary-375x812.png'), full_page=True)
        board_target.click()
        assert page.locator('#sheet h2').inner_text() == '의뢰 게시판'
        board_text = page.locator('#sheet').inner_text()
        assert '북쪽 숲의 버섯' in board_text
        assert '완료' in board_text
        assert '숲길의 표식' in board_text
        assert '장인이 찾는 재료' in board_text
        assert board_text.count('새 의뢰') == 2
        page.screenshot(path=str(OUT / 'ux-c08-quest-board-375x812.png'), full_page=True)
        page.locator('#questBoardClose').click()

        # The completed request keeps its four-event history under the same permanent place.
        page.evaluate('GameFlow.showJourney()')
        page.locator('#journeyView').wait_for(state='visible')
        page.evaluate('''() => {
          for (const selector of [
            '.journeyChapter[data-chapter-id="waterway-side-quests"]',
            '.journeyRegion[data-journey-region-id="north-forest"]',
            '.journeyQuest[data-journey-quest-id="north-forest-mushrooms"]'
          ]) document.querySelector(selector).open = true;
        }''')
        completed_quest = page.locator('.journeyQuest[data-journey-quest-id="north-forest-mushrooms"]')
        assert '완료' in completed_quest.locator(':scope > .journeyQuestSummary').inner_text()
        assert completed_quest.locator('.journeyNode').count() == 4
        assert completed_quest.locator('.journeyNode[data-state="complete"]').count() == 4
        page.screenshot(path=str(OUT / 'ux-c08-journey-completed-quest-375x812.png'))

        # The two real follow-up requests are accepted independently from the board.
        page.evaluate('GameFlow.showWorld()')
        assert page.locator('.worldInnMarker').get_attribute('class').find('has-new-quest') >= 0
        assert page.locator('.worldInnQuestBadge').is_visible()
        for quest_id, stage_id in [
            ('north-forest-signs', 'north-forest-stage-2'),
            ('north-forest-materials', 'north-forest-stage-4')
        ]:
            page.locator('.worldInnMarker').click()
            page.locator('#innLobbyView').wait_for(state='visible')
            page.locator('#innLobbyTargets [data-interaction="board"]').click()
            page.locator(f'[data-quest-id="{quest_id}"]').click()
            assert page.locator('#storyView').is_visible()
            finish_story(page)
            assert page.locator('#tutorialView').is_visible()
            assert page.evaluate('current().id') == stage_id
            page.evaluate('GameFlow.showWorld()')
            page.locator('#worldView').wait_for(state='visible')
        assert 'has-new-quest' not in page.locator('.worldInnMarker').get_attribute('class')

        # Requests remain siblings under the permanent northern-forest place.
        page.evaluate('GameFlow.showJourney()')
        page.evaluate('''() => {
          JourneyRuntime.render();
          for (const selector of [
            '.journeyChapter[data-chapter-id="waterway-side-quests"]',
            '.journeyRegion[data-journey-region-id="north-forest"]'
          ]) document.querySelector(selector).open = true;
        }''')
        sibling_ids = page.locator('.journeyRegion[data-journey-region-id="north-forest"] .journeyQuest').evaluate_all(
            '(items) => items.map(item => item.dataset.journeyQuestId)')
        assert sibling_ids == ['north-forest-mushrooms', 'north-forest-signs', 'north-forest-materials'], sibling_ids
        assert page.locator('.journeyQuest[data-journey-quest-id="north-forest-mushrooms"] .journeyNode').count() == 4
        assert page.locator('.journeyQuest[data-journey-quest-id="north-forest-signs"] .journeyNode').count() == 5
        assert page.locator('.journeyQuest[data-journey-quest-id="north-forest-materials"] .journeyNode').count() == 5
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(OUT / 'ux-c08-journey-sibling-quests-375x812.png'))

        # Entering a place with two active requests opens a picker instead of choosing by data order.
        assert page.evaluate("GameFlow.enterRegion('north-forest')") is True
        assert page.locator('#sheet h2').inner_text() == '이어갈 의뢰'
        quest_choices = page.locator('#flowQuestChoices .flowQuestChoice')
        assert quest_choices.count() == 2
        assert quest_choices.evaluate_all('(items) => items.map(item => item.querySelector("strong").textContent)') == [
            '숲길의 표식', '장인이 찾는 재료'
        ]
        assert all(box['height'] >= 48 for box in quest_choices.evaluate_all(
            '(items) => items.map(item => item.getBoundingClientRect().toJSON())'))
        page.screenshot(path=str(OUT / 'ux-c08-shared-place-picker-375x812.png'))
        page.locator('#flowQuestPickerClose').click()
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

        # At the settled Chapter 1 state, every map place uses one short description.
        place_summaries = {
            'gate-town': '마을 밖 길로 이어지는 관문이야.',
            'workshop-town': '수차와 공방이 모여 있는 골짜기야.',
            'market-town': '사람과 물건이 모이는 장터야.',
            'border-village': '물길마을 밖으로 이어지는 다음 정착지야.',
            'council-town': '마을 사람들이 함께 의논하는 곳이야.',
            'academic-tower': '오래된 기술과 기록이 모이는 탑이야.'
        }
        completed_region_ids = {'gate-town', 'workshop-town', 'market-town'}
        enterable_region_ids = {'academic-tower', 'border-village'}
        for region_id, summary in place_summaries.items():
            page.locator(f'.regionCard[data-region-id="{region_id}"]').click()
            page.locator('#worldPlaceClose').wait_for(state='visible')
            place_text = page.locator('#sheet').inner_text()
            assert summary in place_text, (region_id, place_text)
            assert '핵심 의뢰를 완료했어' not in place_text, (region_id, place_text)
            assert page.locator('#sheet .pinyin').count() == 0, region_id
            assert page.locator('#sheet .worldPlaceState').count() == 0, region_id
            if region_id in completed_region_ids:
                assert page.locator('#worldPlaceGo').inner_text() == '다시 연습하기', region_id
            elif region_id in enterable_region_ids:
                expected_action = '탑으로 들어가기' if region_id == 'academic-tower' else '이곳으로 가기'
                assert page.locator('#worldPlaceGo').inner_text() == expected_action, region_id
            else:
                assert page.locator('#worldPlaceGo').count() == 0, region_id
                assert page.locator('#sheet .sheetactions button:disabled').inner_text() == '장터에서 회의 소식 듣기', region_id
            sheet_height = page.locator('#sheet').evaluate('(el)=>el.getBoundingClientRect().height')
            assert sheet_height < 400, (region_id, sheet_height)
            page.screenshot(path=str(OUT / f'ux-place-{region_id}-summary-375x812.png'), full_page=True)
            page.locator('#worldPlaceClose').click()

        # Practice opens the chosen completed region instead of looking for a new quest.
        page.locator('.regionCard[data-region-id="market-town"]').click()
        page.locator('#worldPlaceGo').click()
        page.locator('#journeyView').wait_for(state='visible')
        market_practice = page.locator('.journeyRegion[data-journey-region-id="market-town"]')
        assert market_practice.is_visible()
        assert market_practice.evaluate('(el)=>el.open') is True
        assert page.locator('[data-journey-filter="stage"]').get_attribute('aria-pressed') == 'true'
        assert market_practice.locator('.journeyNode[data-node-id^="stage:"][data-state="complete"]').count() == 8
        page.wait_for_timeout(500)
        market_box = market_practice.bounding_box()
        assert market_box and -1 <= market_box['y'] < page.viewport_size['height'], market_box
        page.screenshot(path=str(OUT / 'ux-place-market-practice-list-375x812.png'))
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

        page.locator('.worldForestQuestMarker').click()
        forest_text = page.locator('#sheet').inner_text()
        assert '진행할 수 있는 의뢰가 2개' in forest_text
        assert page.locator('#northForestGo').count() == 0
        forest_choices = page.locator('.northForestQuestChoice')
        assert forest_choices.count() == 2
        assert forest_choices.evaluate_all('(items) => items.map(item => item.dataset.forestQuestId)') == [
            'north-forest-signs', 'north-forest-materials'
        ]
        assert all(box['height'] >= 44 for box in forest_choices.evaluate_all(
            '(items) => items.map(item => item.getBoundingClientRect().toJSON())'))
        assert page.locator('#northForestPractice').inner_text() == '의뢰 보기 · 다시 하기'
        assert '첫 자유 의뢰에서 다녀온 북쪽 숲이야' not in forest_text
        assert '지금은 새로 맡은 일이 없어' not in forest_text
        page.screenshot(path=str(OUT / 'ux-place-north-forest-summary-375x812.png'), full_page=True)
        page.locator('#northForestPractice').click()
        page.locator('#journeyView').wait_for(state='visible')
        forest_practice = page.locator('.journeyRegion[data-journey-region-id="north-forest"]')
        assert forest_practice.is_visible()
        assert forest_practice.evaluate('(el)=>el.open') is True
        assert forest_practice.locator('.journeyNode[data-node-id="stage:first-free-quest-forest"][data-state="complete"]').count() == 1

        assert not errors, errors
        assert not missing, missing
        context.close()
        browser.close()
finally:
    server.shutdown()

print(f'PASS: C08 first free quest browser smoke. Screenshots: {OUT}')
