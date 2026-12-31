"""Mobile Chromium + WebKit smoke for Progress-Linked Lexicon Confusion Atlas & Reader bridge."""
import http.server
import json
import os
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(os.environ.get('TEST_OUTPUT', '/tmp/chinese-word-tactics-lexicon-confusion'))
OUT.mkdir(parents=True, exist_ok=True)


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def translate_path(self, request_path):
        request_path = request_path.split('?', 1)[0]
        prefix = '/chinese-word-tactics/'
        if not request_path.startswith(prefix):
            return str(ROOT / '__missing__')
        return str(ROOT / request_path[len(prefix):])


def assert_touch_targets(page, selector):
    targets = page.locator(selector).evaluate_all(
        """nodes => nodes.filter(node => {
            const style = getComputedStyle(node), box = node.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && box.width && box.height;
        }).map(node => {
            const box = node.getBoundingClientRect();
            return { text: node.textContent.trim().slice(0, 24), width: box.width, height: box.height };
        })"""
    )
    assert targets, f'no visible targets for {selector}'
    bad = [t for t in targets if t['width'] < 43.5 or t['height'] < 43.5]
    assert not bad, f'touch targets under 44px for {selector}: {bad}'


server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/chinese-word-tactics/'

SAMPLE_ARTICLE = (
    '這項路線調整雖然短期內增加了轉乘時間，然而尖峰時段的瓶頸反而明顯改善。\n'
    '此外，承辦單位須於週五前完成標示更新，否則現場仍可能出現混亂；其中北側出口最為關鍵。'
    '因此，工作人員將優先更新北側的標示。'
)

try:
    with sync_playwright() as pw:
        for browser_name in os.environ.get('BROWSERS', 'chromium,webkit').split(','):
            launch = {}
            if browser_name == 'chromium':
                launch['args'] = ['--no-sandbox']
                if os.environ.get('CHROMIUM_PATH'):
                    launch['executable_path'] = os.environ['CHROMIUM_PATH']
            browser = getattr(pw, browser_name).launch(**launch)

            for width, height in [(375, 812), (320, 568)]:
                context = browser.new_context(
                    viewport={'width': width, 'height': height},
                    device_scale_factor=2 if (browser_name == 'webkit' and width == 375) else 1,
                    is_mobile=True,
                    has_touch=True,
                )
                page = context.new_page()
                page.set_default_timeout(8000)
                errors, missing = [], []
                page.on('pageerror', lambda err: errors.append(str(err)))
                page.on('response', lambda res: missing.append(res.url)
                        if res.status >= 400 and 'favicon' not in res.url else None)

                page.goto(URL)
                page.wait_for_function('!!window.GameFlow && !!window.LexiconRuntime && !!window.ReaderRuntime && !!window.LexiconConfusion')

                # 1. With ZERO campaign progress, Reader -> 표지어 비교 -> Confusion Detail still opens immediately (no lock!)
                page.click('#landingReader')
                page.fill('#readerTitle', '路線調整觀察')
                page.fill('#readerText', SAMPLE_ARTICLE)
                page.click('#readerRead')
                assert page.locator('#readerBody').text_content() == SAMPLE_ARTICLE
                page.check('#readerToggle')
                drawer = page.locator('#readerMarkerDrawer')
                assert drawer.is_visible()
                assert not drawer.evaluate('el => el.open')
                page.locator('#readerMarkerSummary').click()
                assert drawer.evaluate('el => el.open')
                assert_touch_targets(page, '#readerMarkerChips button:visible')

                page.locator('#readerMarkerChips button', has_text='然而').click()
                assert page.locator('#wordsView').is_visible()
                assert page.locator('#wordsTitle').inner_text() == '역접과 역전'
                assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == '然而'
                assert page.locator('.lexiconPracticeBtn').count() == 0  # locked in campaign -> hidden cleanly
                page.click('#wordsBackBtn')
                assert page.locator('#readerView').is_visible()
                assert page.locator('#readerToggle').is_checked()
                assert page.locator('#readerBody').text_content() == SAMPLE_ARTICLE

                for word, title in [('此外', '전자 · 후자 · 추가'), ('因此', '서면어 지시와 관점')]:
                    if not drawer.evaluate('el => el.open'):
                        page.click('#readerMarkerSummary')
                    page.locator('#readerMarkerChips button', has_text=word).click()
                    assert page.locator('#wordsTitle').inner_text() == title
                    assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == word
                    page.click('#wordsBackBtn')

                # 2. Seed realistic partial campaign progress (completed through gate-stage-1 + Academic Tower 01 completed, 02 unlocked)
                page.evaluate('''() => {
                    const progress = JourneyProgress.normalize({
                        seenStories: ['prologue-departure', 'prologue-forest-voices', 'academic-tower-arrival', 'academic-tower-turn-intro', 'academic-tower-turn-after-que'],
                        completedStages: ['stage-0', 'stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5', 'gate-stage-1', 'academic-tower-turn-01-que'],
                        completedMilestones: ['academic-tower-entered'],
                        lastLocation: { view: 'world' }
                    });
                    localStorage.setItem(JourneyProgress.KEY, JSON.stringify(progress));
                }''')
                page.reload()
                page.wait_for_function('!!window.GameFlow && !!window.LexiconRuntime && !!window.LexiconConfusion')

                page.evaluate('GameFlow.showWords()')
                assert page.locator('#wordsModeBar').is_visible()
                page.locator('#wordsModeBar [data-lexicon-mode="confusion"]').click()
                assert page.locator('#wordsChapterBar').is_hidden()

                # Option C: only the 2 encountered sets show by default.
                assert page.locator('.lexiconConfRow').count() == 2
                toggle = page.locator('[data-lexicon-conf-toggle]')
                assert toggle.is_visible()
                assert '8' in toggle.inner_text()
                assert toggle.get_attribute('aria-expanded') == 'false'
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert_touch_targets(page, '.lexiconConfRow:visible, [data-lexicon-conf-toggle]:visible, .lexiconCharChip:visible')
                if browser_name == 'webkit' and width == 375:
                    page.screenshot(path=str(OUT / '01-conf-home-progress-webkit-375.png'), full_page=True)

                # Expand upcoming sets -> all 10 sets + full character index visible
                toggle.click()
                assert toggle.get_attribute('aria-expanded') == 'true'
                assert page.locator('.lexiconConfRow').count() == 10
                assert page.locator('.lexiconCharChip').count() >= 20
                if browser_name == 'webkit' and width == 375:
                    page.screenshot(path=str(OUT / '02-conf-home-expanded-webkit-375.png'), full_page=True)

                chapter2 = [
                    ('conf-notice-limit', 'border-stage-01-notice', ['目前', '暫時', '限制']),
                    ('conf-order-addition', 'border-stage-02-departure', ['前者', '後者', '此外']),
                ]
                for set_id, _, words in chapter2:
                    page.locator(f'.lexiconConfRow[data-lexicon-conf-set="{set_id}"]').click()
                    assert page.locator('.lexiconConfTab').all_inner_texts() == words
                    assert page.locator('.lexiconConfPair').count() >= 2
                    for word in words:
                        page.locator(f'.lexiconConfTab[data-lexicon-conf-tab="{word}"]').click()
                        assert word in page.locator('.lexiconConfExZh').inner_text()
                        assert page.locator('.lexiconConfStage svg').is_visible()
                    page.click('#wordsBackBtn')

                # Open 역접과 역전 -> 卻 shows 다시 연습하기 (completed), 然而 shows 연습하러 가기 (unlocked!)
                page.locator('.lexiconConfRow', has_text='역접과 역전').click()
                assert page.locator('#wordsTitle').inner_text() == '역접과 역전'
                practice_btn = page.locator('.lexiconPracticeBtn')
                assert practice_btn.is_visible()
                assert '다시 연습하기' in practice_btn.inner_text()
                assert '학술탑 1-1' in practice_btn.inner_text()
                assert_touch_targets(page, '.lexiconConfTab:visible, .lexiconPracticeBtn:visible, .lexiconConfTableRow:visible')

                # Switch tab to 然而 -> unlocked uncompleted stage -> 연습하러 가기!
                page.locator('.lexiconConfTab', has_text='然而').click()
                assert '연습하러 가기' in practice_btn.inner_text()
                assert '학술탑 1-2' in practice_btn.inner_text()
                if browser_name == 'webkit' and width == 375:
                    page.wait_for_timeout(550)
                    page.screenshot(path=str(OUT / '03-conf-detail-practice-webkit-375.png'), full_page=True)

                # Tap 연습하러 가기 -> launches real stage in #tutorialView
                practice_btn.click()
                assert page.locator('#tutorialView').is_visible()
                assert page.evaluate('TacticalGame.stageId()') == 'academic-tower-turn-02-raner'

                # 2b. Verify 4th floor (conf-epistemic), 3rd floor (conf-er-family) & 2nd floor (conf-concession) free-entry direct jumps!
                page.evaluate('LexiconRuntime.openConfusion({ setId: "conf-epistemic", word: "顯然" })')
                assert page.locator('#wordsTitle').inner_text() == '추론 · 필연 · 확신 · 제한'
                epistemic_btn = page.locator('.lexiconPracticeBtn')
                assert epistemic_btn.is_visible()
                assert '학술탑 4-1' in epistemic_btn.inner_text()
                assert '연습하러 가기' in epistemic_btn.inner_text()
                epistemic_btn.click()
                assert page.locator('#storyView').is_visible()
                assert '보고서 위의 선' in page.locator('#storyTitle').inner_text()

                page.evaluate('LexiconRuntime.openConfusion({ setId: "conf-er-family", word: "因而" })')
                er_btn = page.locator('.lexiconPracticeBtn')
                assert er_btn.is_visible()
                assert '학술탑 3-1' in er_btn.inner_text()

                page.evaluate('LexiconRuntime.openConfusion({ setId: "conf-concession", word: "固然" })')
                concession_btn = page.locator('.lexiconPracticeBtn')
                assert concession_btn.is_visible()
                assert '학술탑 2-1' in concession_btn.inner_text()

                # 3. Also test 경로와 경계 replay jump (通過 -> stage-3)
                page.evaluate('LexiconRuntime.openConfusion({ setId: "conf-path-boundary", word: "通過" })')
                assert page.locator('#wordsTitle').inner_text() == '경로와 경계'
                path_practice = page.locator('.lexiconPracticeBtn')
                assert path_practice.is_visible()
                assert '다시 연습하기' in path_practice.inner_text()
                assert '숲길' in path_practice.inner_text()
                path_practice.click()
                assert page.locator('#tutorialView').is_visible()
                assert page.evaluate('TacticalGame.stageId()') == 'stage-3'

                # 4. Individual word detail -> 혼동 비교 cross-link (通過)
                page.evaluate('LexiconRuntime.open({ word: "通過" })')
                assert page.locator('#wordsTitle').inner_text() == '通過'
                page.locator('.lexiconConfBridgeBtn').click()
                assert page.locator('#wordsTitle').inner_text() == '경로와 경계'
                page.click('#wordsBackBtn')
                assert page.locator('#wordsTitle').inner_text() == '通過'

                # Each completed stage reveals its own set and replay destination.
                for set_id, stage_id, words in chapter2 + [
                    ('conf-reference', 'council-stage-02-joint', ['因此']),
                ]:
                    page.evaluate('''stage => {
                        const progress = GameFlow.progress();
                        progress.completedStages.push(stage);
                        localStorage.setItem(JourneyProgress.KEY, JSON.stringify(progress));
                    }''', stage_id)
                    page.reload()
                    page.wait_for_function('!!window.GameFlow && !!window.LexiconRuntime')
                    page.evaluate('GameFlow.showWords()')
                    page.locator('#wordsModeBar [data-lexicon-mode="confusion"]').click()
                    row = page.locator(f'.lexiconConfRow[data-lexicon-conf-set="{set_id}"]')
                    expected = '3/5' if set_id == 'conf-reference' else '3/3'
                    assert row.locator('.lexiconConfCount').inner_text() == expected
                    if stage_id == 'border-stage-01-notice':
                        assert page.locator('.lexiconConfRow[data-lexicon-conf-set="conf-order-addition"]').count() == 0
                    row.click()
                    for word in words:
                        page.locator(f'.lexiconConfTab[data-lexicon-conf-tab="{word}"]').click()
                        assert practice_btn.get_attribute('data-lexicon-practice-stage') == stage_id
                        assert '다시 연습하기' in practice_btn.inner_text()

                assert not errors, f'{browser_name} {width}x{height} pageerrors: {errors}'
                assert not missing, f'{browser_name} {width}x{height} 404s: {missing}'
                context.close()
            browser.close()
            print(f'PASS {browser_name}: progress-linked lexicon confusion atlas & practice jump (375x812, 320x568)')
finally:
    server.shutdown()
