"""End-to-end mobile smoke for Academic Tower rooms 01 through 05."""
from tower_browser_helpers import solve
import http.server
import json
import os
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
OUT = Path(os.environ.get("TEST_OUTPUT", "/tmp/chinese-word-tactics-tests"))
OUT.mkdir(parents=True, exist_ok=True)


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def translate_path(self, request_path):
        request_path = request_path.split("?", 1)[0]
        prefix = "/chinese-word-tactics/"
        return str(ROOT / (request_path[len(prefix):] if request_path.startswith(prefix) else "__missing__"))


def finish_story(page):
    total = int(page.locator("#storyCount").inner_text().split("/")[1].strip())
    for _ in range(total):
        page.locator("#storyNext").click()


def choose(page, action, value=None):
    selector = f'[data-academic-action="{action}"]'
    if value is not None:
        selector += f'[data-value="{value}"]'
    for key in ['edit-memo', 'edit-link']:
        panel = page.locator(f'details[data-mvp-detail="{key}"]')
        if panel.count() and panel.locator(selector).count() and panel.get_attribute('open') is None:
            panel.locator('summary').first.click()
    page.locator(selector).click()


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{server.server_port}/chinese-word-tactics/"

errors = []
missing = []
try:
    with sync_playwright() as playwright:
        launch = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROMIUM_PATH"):
            launch["executable_path"] = os.environ["CHROMIUM_PATH"]
        browser = playwright.chromium.launch(**launch)
        context = browser.new_context(
            viewport={"width": 375, "height": 812}, device_scale_factor=1,
            is_mobile=True, has_touch=True
        )
        page = context.new_page()
        page.set_default_timeout(6000)
        page.on("pageerror", lambda error: errors.append(error.stack or str(error)))
        page.on("response", lambda response: missing.append(response.url)
                if response.status >= 400 and "favicon" not in response.url else None)
        seeded_progress = {
            "seenStories": ["chapter1-room-finale", "workshop-finale"],
            "completedStages": ["stage-5"],
            "completedMilestones": ["chapter1-complete"],
            "acknowledgedNodes": ["story:chapter1-room-finale"],
            "stageOutcomes": {},
            "lastLocation": {"view": "world"}
        }
        page.add_init_script(
            "if (!localStorage.getItem('chinese-word-tactics-journey-v1')) "
            "localStorage.setItem('chinese-word-tactics-journey-v1', "
            + json.dumps(json.dumps(seeded_progress)) + ");"
        )
        page.goto(URL)
        page.wait_for_function("!!window.GameFlow && !!window.AcademicTowerMechanic && !!window.AcademicTowerRuntime")

        assert page.evaluate("GameFlow.playStory('academic-tower-arrival')")
        assert page.locator("#storyView").is_visible()
        assert "學術塔門前" in page.locator("#storyPlace").inner_text()
        finish_story(page)
        # Arrival now opens the 5-floor hub immediately; Floor 1 room 1-1 plays turn-intro before 01-que.
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator(".academicFloorTab").count() == 5
        assert page.locator('[data-room-id="academic-tower-turn-01-que"]').get_attribute("data-state") == "available"
        page.locator('[data-room-id="academic-tower-turn-01-que"]').click()
        assert "연구실의 오래된 색인" in page.locator("#storyTitle").inner_text()
        finish_story(page)

        page.wait_for_function("TacticalGame.stageId() === 'academic-tower-turn-01-que'")
        assert page.locator("#tutorialView").is_visible()
        assert page.locator("#stageKicker").inner_text() == "학술탑 · 1층 수로 기록대 1-1"
        assert "그런데" in page.locator(".v03MeaningBar").inner_text()
        assert page.locator('[data-academic-action="v03-explore"]').count() == 2
        assert page.locator('.fs-svg').count() >= 1
        choose(page, 'v03-toggle-gloss')
        assert page.locator('.v03GlossChip').count() >= 2
        choose(page, 'v03-gloss', '偏僻')
        assert '외지다' in page.locator('.v03GlossDetail').inner_text()
        choose(page, 'v03-explore', 'erqie')
        choose(page, 'v03-next')
        assert page.locator('.fs-svg').count() == 0
        choose(page, 'v03-answer', 'same-add')
        assert page.locator('.fs-svg.fs-pending').count() >= 1
        saved = page.evaluate('state.academicTower')
        page.reload(); page.wait_for_function('!!window.AcademicTowerRuntime'); assert page.evaluate('GameFlow.resume()')
        assert page.evaluate('state.academicTower') == saved
        solve(page)
        if page.locator('[data-academic-action="finish-mvp"]').count():
            choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        assert "두 사실을 살려 메모를 고침" in page.locator("#completionBar").inner_text()
        page.screenshot(path=str(OUT / "academic-tower-01-complete-375x812.png"), full_page=True)
        page.locator("#flowNext").click()

        assert "메모에 남길 것" in page.locator("#storyTitle").inner_text()
        finish_story(page)
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "1/5"
        assert "기대와 전환" in page.locator("#academicTowerSummary").inner_text()
        assert page.locator('[data-room-id="academic-tower-turn-01-que"]').get_attribute("data-state") == "complete"
        assert page.locator('[data-room-id="academic-tower-turn-02-raner"]').get_attribute("data-state") == "available"
        assert page.locator('[data-room-id="academic-tower-turn-03-expectation"]').get_attribute("data-state") == "available"

        page.locator('[data-room-id="academic-tower-turn-03-expectation"]').click()
        solve(page)
        choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        assert "예상과 실제의 관계를 분류함" in page.locator("#completionBar").inner_text()
        page.screenshot(path=str(OUT / "academic-tower-03-complete-375x812.png"), full_page=True)
        page.locator("#flowNext").click()
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "2/5"
        assert page.locator('[data-room-id="academic-tower-turn-02-raner"]').get_attribute("data-state") == "available"

        page.locator('[data-room-id="academic-tower-turn-02-raner"]').click()
        solve(page)
        if page.locator('[data-academic-action="finish-mvp"]').count():
            choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        page.locator("#flowNext").click()
        assert "다르다는 것과 대신 생긴 것" in page.locator("#storyTitle").inner_text()
        finish_story(page)
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "3/5"
        assert page.locator('[data-room-id="academic-tower-turn-04-faner"]').get_attribute("data-state") == "available"

        page.locator('[data-room-id="academic-tower-turn-04-faner"]').click()
        assert page.locator('[data-academic-action="v03-explore"]').count() == 3
        assert page.locator('.fs-svg').count() >= 1
        choose(page, 'v03-explore', 'faner')
        choose(page, 'v03-next')
        assert "水車" in page.locator(".v03SourceText").inner_text()
        assert page.locator('.fs-svg').count() == 0
        choose(page, 'v03-answer', 'faster')
        assert page.locator('.fs-svg.fs-pending').count() >= 1
        assert "정반대" in page.locator('.v03Feedback').inner_text()
        choose(page, 'v03-answer', 'stopped')
        assert page.locator('.fs-svg').count() >= 1 and page.locator('.fs-svg.fs-pending').count() == 0
        choose(page, 'v03-next')
        choose(page, 'v03-answer', 'stopped-soon')
        saved = page.evaluate('state.academicTower')
        page.reload(); page.wait_for_function('!!window.AcademicTowerRuntime'); assert page.evaluate('GameFlow.resume()')
        assert page.evaluate('state.academicTower') == saved
        solve(page)
        choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        page.locator("#flowNext").click()
        assert "흩어진 세 장" in page.locator("#storyTitle").inner_text()
        finish_story(page)
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "4/5"
        assert page.locator('[data-room-id="academic-tower-turn-05-synthesis"]').get_attribute("data-state") == "available"

        page.locator('[data-room-id="academic-tower-turn-05-synthesis"]').click()
        def check_synthesis(page, blank, phase):
            if blank.get('sign'):
                if phase in ('initial', 'selected'):
                    assert page.locator('.v03FlowStage .fs-svg').count() == 0, (blank['id'], phase)
                elif phase == 'confirmed':
                    assert page.locator('.v03FlowStage.v03RevealPanel .fs-svg').count() == 1, blank['id']
            if blank['id'] == 'r1' and phase == 'initial':
                choose(page, 'select-connector', '竟然')
                choose(page, 'submit-connector')
                assert page.locator('.v03FlowStage .fs-svg').count() == 0
                assert page.locator('.academicMvpFeedback').get_attribute('data-verdict') == 'incorrect'
            if blank['id'] == 'dispatch' and phase == 'initial':
                choose(page, 'select-connector', '舊圖已經記下確切的安全水量刻度，工坊可直接照圖操作不必再測。')
                choose(page, 'submit-connector')
                assert '정확한 적정량' in page.locator('.academicMvpFeedback').inner_text()
                assert page.locator('.v03FlowStage .fs-svg').count() == 0
        solve(page, check_synthesis)
        choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        assert "기록과 전달할 판단을 정리함" in page.locator("#completionBar").inner_text()
        page.screenshot(path=str(OUT / "academic-tower-05-complete-375x812.png"), full_page=True)
        page.locator("#flowNext").click()
        assert "첫 번째 가설" in page.locator("#storyTitle").inner_text()
        finish_story(page)
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "✓"
        assert "기대와 전환" in page.locator("#academicTowerSummary").inner_text()
        assert page.locator('.academicHubGroup h3').count() == 0
        assert page.locator('.academicHubGroup[data-group="floor-rooms"] .academicRoomBadge').count() == 5
        assert page.locator('.academicFloorTab').count() == 5

        # Switch to Floor 2: 2-1 free v0.3 study + 2-2 03A (no internal 03A code shown)
        page.locator('.academicFloorTab[data-floor="2"]').click()
        assert '옛 지도·연혁실' in page.locator('#academicTowerBundleTitle').inner_text()
        f2_v03 = page.locator('[data-room-id="academic-tower-turn-03d-concession"]')
        assert f2_v03.get_attribute('data-state') == 'available'
        room_03a = page.locator('[data-room-id="academic-tower-turn-03a-ran-family"]')
        assert room_03a.count() == 1
        assert '색인 옆의 메모' in room_03a.inner_text()
        assert '03A' not in room_03a.inner_text()

        # Play Floor 4 free-entry v0.3 study end-to-end (intro -> contrast-lab -> forward-clause pending/solve -> in-text-scope -> reading -> result -> hub)
        page.locator('.academicFloorTab[data-floor="4"]').click()
        assert '보고서 대조실' in page.locator('#academicTowerBundleTitle').inner_text()
        f4_v03 = page.locator('[data-room-id="academic-tower-turn-03c-epistemic"]')
        assert f4_v03.get_attribute('data-state') == 'available'
        f4_v03.click()
        assert page.locator('#storyView').is_visible()
        assert '보고서 위의 선' in page.locator('#storyTitle').inner_text()
        finish_story(page)
        page.wait_for_function("TacticalGame.stageId() === 'academic-tower-turn-03c-epistemic'")
        # Step 1: contrast-lab has 4 tabs and FlowSigns SVG
        assert page.locator('[data-academic-action="v03-explore"]').count() == 4
        assert page.locator('.fs-svg').count() >= 1
        page.locator('[data-academic-action="v03-explore"]').nth(1).click()
        choose(page, 'v03-next')
        # Step 2: forward-clause hides SVG before attempt, reveals pending SVG on wrong pick, then solves
        assert page.locator('.fs-svg').count() == 0
        f4_tasks = page.evaluate('current().academicTower.tasks')
        wrong_opt = next(o['id'] for o in f4_tasks[1]['options'] if o['id'] != f4_tasks[1]['answer'])
        choose(page, 'v03-answer', wrong_opt)
        assert page.locator('.fs-svg.fs-pending').count() >= 1
        choose(page, 'v03-answer', f4_tasks[1]['answer'])
        choose(page, 'v03-next')
        # Step 3: second forward-clause
        choose(page, 'v03-answer', f4_tasks[2]['answer'])
        choose(page, 'v03-next')
        # Step 4: in-text-scope
        choose(page, 'v03-select-clause', f4_tasks[3]['answer'])
        choose(page, 'v03-check-clause')
        choose(page, 'v03-next')
        # Step 5: unassisted reading (zero FlowSigns SVG, zero <mark>)
        assert page.locator('.fs-svg').count() == 0
        choose(page, 'v03-answer', f4_tasks[4]['answer'])
        assert page.locator('.fs-svg').count() == 0
        choose(page, 'finish-mvp')
        page.locator('#flowNext').wait_for(state='visible')
        page.locator('#flowNext').click()
        assert '세 칸으로 나눈 보고서' in page.locator('#storyTitle').inner_text()
        finish_story(page)
        page.locator('#academicTowerView').wait_for(state='visible')
        page.locator('.academicFloorTab[data-floor="4"]').click()
        assert page.locator('[data-room-id="academic-tower-turn-03c-epistemic"]').get_attribute('data-state') == 'complete'

        # Floor 3 before rain hides 04A completely; 3-1 is open and planned slots are 3-3, 3-4
        page.locator('.academicFloorTab[data-floor="3"]').click()
        assert page.locator('[data-room-id="academic-tower-turn-04b-er-progression"] .academicTowerRoomNumber').inner_text() == '3-1'
        assert page.locator('[data-room-id="academic-tower-turn-04a-er-family"]').count() == 0
        planned_f3 = page.locator('[data-group="planned"] .academicTowerRoomNumber').all_text_contents()
        assert planned_f3 == ['3-3', '3-4'], planned_f3

        # Return to Floor 1 & check Journey synchronization
        page.locator('.academicFloorTab[data-floor="1"]').click()
        page.locator('#academicTowerRooms').evaluate('el => el.scrollTop = el.scrollHeight')
        page.locator('#academicTowerJourneyFooter').click()
        assert page.locator('[data-journey-filter="all"]').get_attribute('aria-pressed') == 'true'
        tower = page.locator('[data-chapter-id="academic-tower-research"]')
        tower_groups = tower.locator('.journeyRegionKo').all_text_contents()
        assert tower_groups[:2] == ['1층 · 수로 기록대 (기대와 전환)', '2층 · 색인 옆의 메모'], tower_groups
        assert '3층 · 비가 그친 물길 (현장 답사)' not in tower_groups, tower_groups  # 04A waits for Chapter 2 rain
        assert '4층 · 보고서 위의 선' in tower_groups, tower_groups
        assert tower.locator('[data-node-id="story:academic-tower-turn-result"]').is_visible()
        assert '두 갈래 연구' in tower.inner_text()
        assert '1-2와 1-3은 어느 쪽부터 살펴봐도 좋아.' in tower.inner_text()
        page.screenshot(path=str(OUT / 'academic-tower-journey-375x812.png'), full_page=True)
        page.evaluate('AcademicTowerRuntime.showHub()')
        assert page.locator('#academicTowerRooms').evaluate('el => el.scrollTop') == 0
        page.screenshot(path=str(OUT / 'academic-tower-hub-complete-375x812.png'), full_page=True)
        assert page.evaluate("GameFlow.progress().completedMilestones.includes('academic-tower-turn-foundation')")
        assert not page.evaluate("GameFlow.progress().completedMilestones.some(id => /academic-tower.*complete/.test(id))")

        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')
        page.locator('.regionCard[data-region-id="academic-tower"]').click()
        # After arrival, tapping the Academic Tower marker enters the 5-floor hub directly (1 tap).
        page.locator('#academicTowerView').wait_for(state='visible')

        before_replay = json.loads(page.evaluate(
            "localStorage.getItem('chinese-word-tactics-journey-v1')"
        ))
        page.locator('[data-room-id="academic-tower-turn-03-expectation"]').click()
        solve(page)
        choose(page, "finish-mvp")
        page.locator("#flowNext").wait_for(state="visible")
        assert page.locator("#flowNext").inner_text() == "연구실로"
        page.locator("#flowNext").click()
        after_replay = json.loads(page.evaluate(
            "localStorage.getItem('chinese-word-tactics-journey-v1')"
        ))
        assert after_replay == before_replay

        page.reload()
        page.wait_for_function("!!window.GameFlow && !!window.AcademicTowerRuntime")
        assert page.evaluate("GameFlow.resume()")
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator('.academicFloorTab[data-floor="1"] small').inner_text() == "✓"
        assert "기대와 전환" in page.locator("#academicTowerSummary").inner_text()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        assert not missing, missing
        context.close()
        browser.close()
finally:
    server.shutdown()

print(f"PASS: Academic Tower rooms 01-05 end-to-end mobile smoke. Screenshots: {OUT}")
