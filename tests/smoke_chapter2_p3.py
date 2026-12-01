"""Chapter 2 P3 end-to-end mobile Playwright regression (Chromium + WebKit)."""
import functools
import json
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
KEY = 'chinese-word-tactics-journey-v1'

COUNCIL_02_STEPS = [
    ('tab', 'ci', None, 2),
    ('choice', 'heavy', 'grain', 1),
    ('choice', 'lack-equipment', 'only-handcart', 2),
    ('choice', 'mismatch-collapse', 'match-self', 2),
]

BORDER_02_STEPS = [
    ('tab', 'extra', None, 2),
    ('choice', 'walk-relay', 'light-convoy', 2),
    ('choice', 'get-receipt', 'wait-heavy', 1),
    ('choice', 'choose-former', 'choose-latter', 2),
]


def assert_mobile_layout(page, view):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'horizontal overflow detected'
    for el in view.locator('button:visible, #fieldHelp summary:visible').all():
        box = el.bounding_box()
        assert box is not None
        assert box['height'] >= 44 and box['width'] >= 44, f'touch target too small: {box} ({el.inner_text()})'


def run_step(page, view, kind, answer, wrong=None, expect_signs=0, check_wrong=False, check_help=False):
    if check_help:
        assert not page.locator('#fieldHelp').evaluate('el => el.open')
        page.locator('#fieldHelp summary').tap()
        assert page.locator('#fieldHelp').evaluate('el => el.open')
        assert page.locator('.fieldReading').first.inner_text().strip()
        page.locator('#fieldHelp summary').tap()
    assert_mobile_layout(page, view)
    if kind == 'tab':
        page.locator(f'[data-tab="{answer}"]').tap()
        assert view.locator('.fieldSignCard svg').count() == expect_signs
        assert_mobile_layout(page, view)
        page.locator('#fieldNext').tap()
        return
    if check_wrong and wrong:
        page.locator(f'[data-choice="{wrong}"]').tap()
        assert view.locator('.fieldFeedback.wrong').is_visible()
        assert view.locator('.fieldEvidenceHit').count() >= 1
        assert view.locator('.fieldSignReveal').count() == 0
        assert page.locator('#fieldNext').count() == 0
    page.locator(f'[data-choice="{answer}"]').tap()
    assert view.locator('.fieldFeedback.good').is_visible()
    assert view.locator('.fieldSignReveal svg').count() == expect_signs
    assert_mobile_layout(page, view)
    page.locator('#fieldNext').tap()


def read_story(page, expected_count):
    page.locator('#storyView').wait_for(state='visible')
    assert page.locator('#storyCount').inner_text() == f'1 / {expected_count}', page.locator('#storyCount').inner_text()
    for _ in range(expected_count):
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.locator('#storyNext').tap()


def exercise_playtest_p3(browser, url, height):
    ctx = browser.new_context(viewport={'width': 375, 'height': height}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))

    # Seed sentinel in real localStorage to confirm playtest isolation.
    page.goto(url)
    page.evaluate("k => localStorage.setItem(k, JSON.stringify({completedStages:['stage-0']}))", KEY)

    page.goto(url + 'index.html?playtest=chapter2-p3')
    page.locator('#worldView').wait_for(state='visible')
    assert page.evaluate("PlaytestMode.active === true && PlaytestMode.presetId === 'chapter2-p3'")

    # Border 02 is still waiting on Council 02 + Inn prep.
    page.locator('.regionCard[data-region-id="border-village"]').tap()
    assert '회의소 합동 회의와 여관 짐 정리를 마치면 바깥으로 떠날 수 있어.' in page.locator('#sheet').inner_text()
    assert page.locator('#worldPlaceGo').inner_text() == '다시 연습하기'
    page.locator('#worldPlaceClose').tap()

    # 1. Enter Council 02 from World Map (1-tap direct entry since Council 01 was already visited).
    page.locator('.regionCard[data-region-id="council-town"]').tap()
    read_story(page, 7)

    view = page.locator('#fieldView')
    view.wait_for(state='visible')
    assert view.get_attribute('data-stage') == 'council-stage-02-joint'
    assert '회의소 · 02' in view.locator('.fieldPlace').inner_text()
    for i, (kind, answer, wrong, expect_signs) in enumerate(COUNCIL_02_STEPS):
        run_step(page, view, kind, answer, wrong=wrong, expect_signs=expect_signs, check_wrong=True, check_help=(i == 0))

    read_story(page, 4)
    # Automatically continues straight into the 5-beat inn farewell & packing story.
    assert page.locator('#storyView').is_visible()
    assert page.evaluate("GameFlow.progress().seenStories.includes('chapter2-council-joint-result')")
    read_story(page, 5)
    page.locator('#worldView').wait_for(state='visible')
    assert page.evaluate("GameFlow.progress().seenStories.includes('chapter2-inn-departure-prep')")

    # Confirm neither the past report nor the completed farewell button appears in the inn lobby.
    page.evaluate('WorldInn.openLobby()')
    page.locator('#innLobbyView').wait_for(state='visible')
    keeper = page.locator('#innLobbyTargets [data-interaction="keeper"]')
    keeper.tap()
    assert page.get_by_role('button', name='대도시로 떠날 인사하기').count() == 0
    assert page.get_by_role('button', name='회의 이야기 전하기').count() == 0
    page.evaluate('GameFlow.showWorld()')
    page.locator('#worldView').wait_for(state='visible')

    # 3. Enter Border 02 from World Map (1-tap direct entry) -> 4 steps -> 6-beat epilogue -> chapter2-complete.
    page.locator('.regionCard[data-region-id="border-village"]').tap()
    read_story(page, 4)

    view.wait_for(state='visible')
    assert view.get_attribute('data-stage') == 'border-stage-02-departure'
    assert '끝마을 · 02' in view.locator('.fieldPlace').inner_text()
    for i, (kind, answer, wrong, expect_signs) in enumerate(BORDER_02_STEPS):
        run_step(page, view, kind, answer, wrong=wrong, expect_signs=expect_signs, check_wrong=True, check_help=(i == 0))

    read_story(page, 6)
    page.locator('#worldView').wait_for(state='visible')
    assert page.evaluate("GameFlow.progress().completedMilestones.includes('chapter2-complete')")
    assert page.evaluate("['其','此','因此','前者','後者','此外'].every(w => LexiconRuntime.snapshot().discovered.includes(w))")
    assert page.locator('#worldView .worldHeading .stagekicker').inner_text() == '2장 완결 · 떠날 채비'

    # Both completed Chapter 2 regions show ✓ on the map and go directly to practice in 1 tap.
    for region in ('council-town', 'border-village'):
        card = page.locator(f'.regionCard[data-region-id="{region}"]')
        assert card.locator('.regionBadge.complete').inner_text() == '✓'
        card.tap()
        page.locator('#journeyView').wait_for(state='visible')
        assert page.locator(f'.journeyRegion[data-journey-region-id="{region}"]').is_visible()
        page.evaluate('GameFlow.showWorld()')
        page.locator('#worldView').wait_for(state='visible')

    # Real localStorage sentinel stayed untouched in playtest mode.
    assert json.loads(page.evaluate("k => localStorage.getItem(k)", KEY)) == {'completedStages': ['stage-0']}
    assert not errors, errors
    ctx.close()


def exercise_seeded_resume_and_replay(browser, url):
    ctx = browser.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))

    page.goto(url)
    page.wait_for_function('!!window.GameFlow && !!window.Chapter2Fields && !!window.SaveData')
    seed = {
        'innVisited': True,
        'heardCouncilNotice': True,
        'seenStories': [
            'chapter1-room-finale', 'chapter2-rain-opening', 'chapter2-market-first-look',
            'chapter2-council-first-intro', 'chapter2-council-first-result',
            'chapter2-border-first-intro', 'chapter2-border-first-result'
        ],
        'completedStages': ['stage-5', 'council-stage-01-minutes', 'border-stage-01-notice'],
        'completedMilestones': ['gate-core', 'workshop-core', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'],
        'acknowledgedNodes': ['story:chapter1-room-finale'],
        'stageOutcomes': {},
        'lastLocation': {'view': 'world'}
    }
    page.evaluate('([key, value]) => localStorage.setItem(key, JSON.stringify(value))', [KEY, seed])
    page.reload()
    page.evaluate('GameFlow.showWorld()')

    # Start Council 02 (1-tap direct entry), complete steps 1-2, verify backup/restore & reload resume at step 3/4.
    page.locator('.regionCard[data-region-id="council-town"]').tap()
    read_story(page, 7)
    view = page.locator('#fieldView')
    view.wait_for(state='visible')
    for i in range(2):
        kind, answer, _, expect_signs = COUNCIL_02_STEPS[i]
        run_step(page, view, kind, answer, expect_signs=expect_signs)

    assert page.evaluate('''() => {
        const backup = SaveData.createBackup(localStorage);
        if (!SaveData.validateBackup(backup).ok) return false;
        localStorage.clear();
        SaveData.restoreBackup(localStorage, backup);
        return true;
    }''')
    page.reload()
    page.locator('#landingPrimary').tap()
    view.wait_for(state='visible')
    assert page.locator('.fieldProgress').inner_text().startswith('3 / 4')
    for i in range(2, 4):
        kind, answer, _, expect_signs = COUNCIL_02_STEPS[i]
        run_step(page, view, kind, answer, expect_signs=expect_signs)
    read_story(page, 4)
    # Auto-chained into Inn Prep; interrupt after 1 beat to verify inn lobby fallback & timeline guard.
    assert page.locator('#storyView').is_visible()
    assert page.locator('#storyCount').inner_text() == '1 / 5'
    page.locator('#storyNext').tap()
    assert page.locator('#storyCount').inner_text() == '2 / 5'
    page.evaluate('GameFlow.showWorld()')
    page.locator('#worldView').wait_for(state='visible')

    # Border sheet guides to the inn, and inn lobby shows ONLY departure farewell (never past 01 report).
    page.locator('.regionCard[data-region-id="border-village"]').tap()
    assert '떠나기 전에 여관에 들러 인사하고 짐을 챙기자.' in page.locator('#sheet').inner_text()
    page.locator('#worldPlaceClose').tap()

    page.evaluate('WorldInn.openLobby()')
    page.locator('#innLobbyTargets [data-interaction="keeper"]').tap()
    assert page.get_by_role('button', name='회의 이야기 전하기').count() == 0
    page.get_by_role('button', name='대도시로 떠날 인사하기').tap()
    assert page.locator('#storyCount').inner_text() == '2 / 5'
    for _ in range(4):
        page.locator('#storyNext').tap()
    page.locator('#worldView').wait_for(state='visible')

    page.locator('.regionCard[data-region-id="border-village"]').tap()
    read_story(page, 4)
    view.wait_for(state='visible')
    for kind, answer, _, expect_signs in BORDER_02_STEPS:
        run_step(page, view, kind, answer, expect_signs=expect_signs)
    read_story(page, 6)
    page.locator('#worldView').wait_for(state='visible')
    assert page.evaluate("GameFlow.progress().completedMilestones.includes('chapter2-complete')")

    # Replay Council 02 from World Map -> Journey practice list (1-tap) and assert all 5 save keys stay identical.
    before = page.evaluate("Object.fromEntries(SaveData.KEY_LIST.map(k => [k, localStorage.getItem(k)]))")
    page.locator('.regionCard[data-region-id="council-town"]').tap()
    page.locator('#journeyView').wait_for(state='visible')
    page.locator('.journeyNode[data-node-id="stage:council-stage-02-joint"]').tap()
    view.wait_for(state='visible')
    for kind, answer, _, expect_signs in COUNCIL_02_STEPS:
        run_step(page, view, kind, answer, expect_signs=expect_signs)
    page.locator('#journeyView').wait_for(state='visible')
    after = page.evaluate("Object.fromEntries(SaveData.KEY_LIST.map(k => [k, localStorage.getItem(k)]))")
    assert before == after, 'replay must not alter any SaveData key'
    assert not errors, errors
    ctx.close()


if __name__ == '__main__':
    server = None
    url = os.environ.get('BASE_URL')
    if not url:
        server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(SimpleHTTPRequestHandler, directory=ROOT))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
    try:
        with sync_playwright() as pw:
            for name in os.environ.get('P3_ENGINES', 'chromium webkit').split():
                browser = getattr(pw, name).launch()
                exercise_playtest_p3(browser, url, 667)
                exercise_seeded_resume_and_replay(browser, url)
                browser.close()
                print(f'PASS {name}: Chapter 2 P3 playtest, Council 02, Inn Prep, Border 02, epilogue, resume, backup & replay')
    finally:
        if server:
            server.shutdown()
