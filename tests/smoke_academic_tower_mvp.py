"""MVP interaction contract: previews, retained context, undo and deliberate completion."""
from tower_browser_helpers import solve
import http.server
import json
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
    def translate_path(self, path):
        return str(ROOT / path.split('?', 1)[0].removeprefix('/chinese-word-tactics/'))

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox'])
        page = browser.new_page(viewport={'width':375, 'height':812}, is_mobile=True, has_touch=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(os.environ.get('ACADEMIC_TOWER_TEST_URL', f'http://127.0.0.1:{server.server_port}/chinese-word-tactics/'))
        page.wait_for_function('!!window.AcademicTowerRuntime')
        def start(suffix):
            page.evaluate('(s)=>TacticalGame.playStage("academic-tower-turn-"+s,{mode:"replay",returnTo:"academic-tower"})', suffix)
        def action(name, value=None):
            selector = f'[data-academic-action="{name}"]'
            if value is not None: selector += f'[data-value="{value}"]'
            page.locator(selector).click()
        start('01-que')
        assert '그런데' in page.locator('.v03MeaningBar').inner_text()
        assert page.locator('[data-academic-action="v03-explore"]').count() == 2
        action('v03-explore', 'erqie')
        assert page.evaluate('state.academicTower.variant') == 1
        page.locator('#undoBtn').click()
        assert page.evaluate('state.academicTower.variant') == 0
        action('v03-toggle-gloss')
        assert page.locator('.v03GlossChip').count() >= 2
        action('v03-gloss', '偏僻')
        assert '외지다' in page.locator('.v03GlossDetail').inner_text()
        action('v03-next')
        assert page.locator('#academicMvpConfirm').is_disabled()
        assert page.locator('.fs-svg').count() == 0
        action('v03-answer', 'same-add')
        assert page.locator('.v03Feedback.wrong').count() == 1
        assert page.locator('.fs-svg.fs-pending').count() >= 1
        page.locator('#undoBtn').click()
        assert page.evaluate('state.academicTower.attempted') is False
        assert page.locator('.fs-svg').count() == 0
        solve(page)
        before = page.evaluate('localStorage.getItem("chinese-word-tactics-journey-v1")')
        action('finish-mvp'); page.locator('#flowNext').click()
        assert page.evaluate('localStorage.getItem("chinese-word-tactics-journey-v1")') == before

        start('04-faner')
        assert page.locator('[data-academic-action="v03-explore"]').count() == 3
        action('v03-next')
        action('v03-answer', 'faster')
        assert page.locator('.v03Feedback.wrong').count() == 1
        page.locator('#undoBtn').click()
        assert page.evaluate('state.academicTower.selected') is None
        action('v03-answer', 'stopped'); action('v03-next')
        action('v03-answer', 'normal'); action('v03-next')
        assert page.locator('#academicMvpConfirm').is_disabled()
        action('v03-select-clause', 'f-expect')
        page.locator('#undoBtn').click()
        assert page.evaluate('state.academicTower.selected') is None
        action('v03-select-clause', 'f-expect'); action('v03-check-clause')
        assert page.locator('.v03Feedback.wrong').count() == 1
        assert page.locator('.v03RoleLegend').count() == 0
        action('v03-select-clause', 'f-reverse'); action('v03-check-clause')
        assert page.locator('.v03RoleLegend').count() == 1
        action('v03-next')
        assert page.locator('.fs-svg').count() == 0
        action('v03-answer', 'reverse-both')
        assert page.locator('.fs-svg').count() == 0
        page.wait_for_timeout(450)
        assert not page.locator('#flowNext').is_visible()
        action('finish-mvp'); page.locator('#flowNext').click()

        start('02-raner')
        assert page.locator('[data-academic-action="v03-explore"]').count() == 2
        action('v03-toggle-gloss')
        assert page.locator('#undoBtn').is_disabled()
        solve(page)
        action('finish-mvp'); page.locator('#flowNext').click()

        page.evaluate('TacticalGame.playStage("academic-tower-turn-03-expectation",{mode:"first-play"})')
        action('v03-next')
        action('v03-answer', 'pos-surprise')
        page.reload(); page.wait_for_function('!!window.AcademicTowerRuntime')
        assert page.evaluate('TacticalGame.resumeStage("academic-tower-turn-03-expectation")')
        assert page.evaluate('state.academicTower.index') == 1
        assert page.evaluate('state.academicTower.selected') == 'pos-surprise'
        solve(page)

        start('05-synthesis')
        assert page.locator('.v03FlowStage .fs-svg').count() == 0
        action('select-connector', '竟然'); action('submit-connector')
        assert page.locator('.academicMvpFeedback').get_attribute('data-verdict') == 'incorrect'
        assert page.locator('.v03FlowStage .fs-svg').count() == 0
        action('select-connector', '果然')
        page.locator('#undoBtn').click()
        assert page.evaluate('state.academicTower.selectedConnectorId') == '竟然'
        action('select-connector', '果然'); action('submit-connector')
        assert page.locator('.v03FlowStage.v03RevealPanel .fs-svg').count() == 1
        solve(page)
        assert not errors, errors
        browser.close()
finally:
    server.shutdown()
print('PASS: Tower MVP preview, context, undo, completion and legacy isolation.')
