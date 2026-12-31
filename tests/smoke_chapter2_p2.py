"""Exercise the shipped entry points in isolated mobile contexts, locally or on Pages."""
import functools
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
COUNCIL = ('council-town', 'chapter2-council-first', 'council-stage-01-minutes', [
    ('tab', 'border', None, 2),
    ('choice', 'incoming', 'old', 1),
    ('choice', 'accurate', 'wrong-wheel', 1),
    ('choice', 'target-town', 'writer-border', 2),
])
BORDER = ('border-village', 'chapter2-border-first', 'border-stage-01-notice', [
    ('choice', 'part', 'when', 1),
    ('choice', 'pass', 'limit', 0),
    ('choice', 'check', 'pass', 0),
    ('choice', 'limit', 'check', 0),
    ('choice', 'unknown-end', 'known-walker', 2),
])
KEY = 'chinese-word-tactics-journey-v1'


def enter(page, region):
    page.locator(f'.regionCard[data-region-id="{region}"]').tap()
    page.locator('#worldPlaceGo').tap()


def assert_mobile_layout(page, view):
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), 'horizontal overflow detected'
    for el in view.locator('button:visible, #fieldHelp summary:visible').all():
        box = el.bounding_box()
        assert box is not None
        assert box['height'] >= 44 and box['width'] >= 44, f'touch target too small: {box} ({el.inner_text()})'


def run_step(page, view, kind, answer, wrong=None, expect_signs=0, check_wrong=False, check_help=False, check_world=False):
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
        if check_world:
            page.locator('#fieldHelp summary').tap()
            step = view.get_attribute('data-step')
            progress = page.evaluate('GameFlow.progress()')
            view.locator('[data-flow-menu]').tap()
            page.locator('#flowWorld').tap()
            assert page.locator('#worldView').is_visible()
            page.locator('#worldBack').tap()
            assert view.is_visible() and view.get_attribute('data-step') == step
            assert view.locator('#fieldHelp[open]').is_visible()
            assert view.locator(f'[data-choice="{wrong}"].wrong-pick').is_visible()
            assert view.locator('.fieldFeedback.wrong').is_visible()
            assert page.evaluate('GameFlow.progress()') == progress
            page.locator('#fieldHelp summary').tap()
    page.locator(f'[data-choice="{answer}"]').tap()
    assert view.locator('.fieldFeedback.good').is_visible()
    assert view.locator('.fieldSignReveal svg').count() == expect_signs
    assert_mobile_layout(page, view)
    page.locator('#fieldNext').tap()


def exercise(browser, url, height, order, legacy):
    ctx = browser.new_context(viewport={'width': 375, 'height': height}, is_mobile=True, has_touch=True)
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto(url)
    page.wait_for_function('!!window.GameFlow && !!window.Chapter2Fields')
    page.evaluate("""key=>localStorage.setItem(key,JSON.stringify({completedStages:['stage-5'],
        completedMilestones:['chapter1-complete'],lastLocation:{view:'world'}}))""", KEY)
    page.reload()
    page.evaluate('GameFlow.showWorld()')
    for region, prefix, stage, _ in order:
        page.locator(f'.regionCard[data-region-id="{region}"]').tap()
        assert page.get_by_role('button', name='큰비가 지난 뒤').is_disabled()
        assert not page.evaluate('id=>GameFlow.playStory(id)', prefix + '-intro')
        assert not page.evaluate('id=>GameFlow.playStage(id)', stage)
        page.locator('#worldPlaceClose').tap()
    page.evaluate("""([key,legacy]) => localStorage.setItem(key, JSON.stringify({
      completedStages:['stage-5'],seenStories:legacy?['first-free-quest-accepted','chapter2-market-first-look']:[],
      completedMilestones:['chapter1-complete',...(legacy?[]:['chapter2-rain-passed'])],
      lastLocation:{view:'world'}
    }))""", [KEY, legacy])
    page.reload()
    page.evaluate('GameFlow.showWorld()')
    for index, (region, prefix, stage, steps) in enumerate(order):
        if region == 'council-town':
            page.locator('.regionCard[data-region-id="council-town"]').tap()
            assert page.get_by_role('button', name='장터에서 회의 소식 듣기').is_disabled()
            page.locator('#worldPlaceClose').tap()
            page.locator('.regionCard[data-region-id="market-town"]').tap()
            page.locator('#worldFirstLookEntry').tap()
            for _ in range(0 if legacy else 4):
                page.locator('#storyNext').tap()
            assert page.evaluate('GameFlow.progress().heardCouncilNotice')
            page.locator('#storyNext').tap()
        enter(page, region)
        beats = (15 if region == 'council-town' else 2) + index
        assert page.locator('#storyCount').inner_text() == f'1 / {beats}'
        if region == 'council-town':
            assert '여관' in page.locator('#storyPlace').inner_text()
        for i in range(beats):
            if region == 'council-town' and i == 3:
                assert '회의소' in page.locator('#storyPlace').inner_text()
            page.locator('#storyNext').tap()
        view = page.locator('#fieldView')
        assert view.is_visible()
        menu = view.locator('[data-flow-menu]')
        box = menu.bounding_box()
        assert min(box['width'], box['height']) >= 44
        step = view.get_attribute('data-step')
        for destination, back in [('Words', 'wordsBackBtn'), ('Journey', 'journeyBack'), ('Settings', 'settingsBack')]:
            menu.tap()
            page.locator(f'#flow{destination}').tap()
            page.locator(f'#{back}').tap()
            assert view.is_visible() and view.get_attribute('data-step') == step
        for i, (kind, answer, wrong, expect_signs) in enumerate(steps):
            run_step(page, view, kind, answer, wrong=wrong, expect_signs=expect_signs, check_wrong=True, check_help=(i == 0), check_world=(i == 1))
            if i == 1:
                assert page.evaluate('''() => {
                    const backup=SaveData.createBackup(localStorage);
                    if (!SaveData.validateBackup(backup).ok) return false;
                    localStorage.clear(); SaveData.restoreBackup(localStorage,backup); return true;
                }''')
                page.reload()
                page.locator('#landingPrimary').tap()
                assert view.is_visible()
                assert page.locator('.fieldProgress').inner_text().startswith(f'{i + 2} /')
        assert page.locator('#storyView').is_visible()
        page.locator('#storyNext').tap()
        if region == 'council-town':
            assert page.locator('#storyNext').inner_text() == '이야기 계속'
            page.locator('#storyNext').tap()
            # Automatically continues into the inn report story, then returns to inn lobby.
            assert page.locator('#storyView').is_visible()
            assert page.locator('#storyCount').inner_text() == '1 / 3'
            page.locator('#storyNext').tap()
            page.reload()
            page.locator('#landingPrimary').tap()
            assert page.locator('#storyCount').inner_text() == '2 / 3'
            beat2_zh = page.locator('#storyZh').inner_text()
            if index == 1:
                assert '邊境村' in beat2_zh and '公告' in beat2_zh, beat2_zh
            else:
                assert '邊境村' not in beat2_zh, beat2_zh
            page.locator('#storyNext').tap()
            page.get_by_role('button', name='로비로', exact=True).tap()
            assert page.locator('#innLobbyView').is_visible()
            assert page.evaluate("GameFlow.progress().seenStories.includes('chapter2-council-inn-report')")
            outcome = page.evaluate('id => GameFlow.progress().stageOutcomes[id]', stage)
            assert outcome['prior'] == bool(index)
            assert outcome['version'] == 2
            assert len(outcome['links']) == len(steps)
            keeper = page.locator('#innLobbyTargets [data-interaction="keeper"]')
            keeper.tap()
            assert page.get_by_role('button', name='회의 이야기 전하기').count() == 0
            page.evaluate('TacticalGame.closeSheet(); GameFlow.showWorld()')
        else:
            page.locator('#storyNext').tap()
            assert page.locator('#worldView').is_visible()
            outcome = page.evaluate('id => GameFlow.progress().stageOutcomes[id]', stage)
            assert outcome['prior'] == bool(index)
            assert outcome['version'] == 2
            assert len(outcome['links']) == len(steps)
            page.evaluate('WorldInn.openLobby()')
            keeper = page.locator('#innLobbyTargets [data-interaction="keeper"]')
            keeper.tap()
            assert page.get_by_role('button', name='회의 이야기 전하기').count() == 0
            page.evaluate('TacticalGame.closeSheet(); GameFlow.showWorld()')
    assert page.evaluate("['該','本','目前','暫時','限制'].every(w=>LexiconRuntime.snapshot().discovered.includes(w))")
    before = page.evaluate("Object.fromEntries(SaveData.KEY_LIST.map(k=>[k,localStorage.getItem(k)]))")
    region, prefix, stage, steps = order[0]
    page.evaluate('r => GameFlow.showRegionPractice(r)', region)
    page.locator(f'.journeyNode[data-node-id="stage:{stage}"]').tap()
    view = page.locator('#fieldView')
    assert view.is_visible()
    for kind, answer, _, expect_signs in steps:
        run_step(page, view, kind, answer, expect_signs=expect_signs, check_wrong=False, check_help=False)
    assert page.locator('#journeyView').is_visible()
    assert before == page.evaluate("Object.fromEntries(SaveData.KEY_LIST.map(k=>[k,localStorage.getItem(k)]))")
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
            for name in os.environ.get('P2_ENGINES', 'chromium webkit').split():
                browser = getattr(pw, name).launch()
                exercise(browser, url, 640, [COUNCIL, BORDER], False)
                exercise(browser, url, 812, [BORDER, COUNCIL], True)
                browser.close()
                print(f'PASS {name}: both orders, legacy, resume, correction, replay, lexicon and backup')
    finally:
        if server:
            server.shutdown()
