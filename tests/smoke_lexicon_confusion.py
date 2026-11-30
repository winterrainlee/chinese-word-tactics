"""Mobile Chromium + WebKit smoke for Lexicon Confusion Atlas & Reader bridge."""
import http.server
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

                # 1. Reader -> collapsed 표지어 비교 drawer -> Confusion Detail -> Back to Reader
                page.click('#landingReader')
                page.fill('#readerTitle', '路線調整觀察')
                page.fill('#readerText', SAMPLE_ARTICLE)
                page.click('#readerRead')
                assert page.locator('#readerBody').text_content() == SAMPLE_ARTICLE
                page.check('#readerToggle')
                drawer = page.locator('#readerMarkerDrawer')
                assert drawer.is_visible()
                assert not drawer.evaluate('el => el.open')
                assert '표지어 비교' in page.locator('#readerMarkerSummary').text_content()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

                page.locator('#readerMarkerSummary').click()
                assert drawer.evaluate('el => el.open')
                assert_touch_targets(page, '#readerMarkerChips button:visible')
                if browser_name == 'webkit' and width == 375:
                    page.screenshot(path=str(OUT / '01-reader-drawer-webkit-375.png'), full_page=True)

                page.locator('#readerMarkerChips button', has_text='然而').click()
                assert page.locator('#wordsView').is_visible()
                assert page.locator('#wordsTitle').inner_text() == '역접과 역전'
                assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == '然而'
                assert page.locator('.lexiconConfStage svg').count() == 1
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert_touch_targets(page, '.lexiconConfTab:visible, .lexiconConfTableRow:visible, .iconbtn:visible')

                # Switch tab inside confusion detail
                page.locator('.lexiconConfTab', has_text='反而').click()
                assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == '反而'
                if browser_name == 'webkit' and width == 375:
                    page.wait_for_timeout(550)
                    page.screenshot(path=str(OUT / '02-confusion-detail-webkit-375.png'), full_page=True)

                # Back returns straight to Reader with toggle & text preserved
                page.click('#wordsBackBtn')
                assert page.locator('#readerView').is_visible()
                assert page.locator('#readerToggle').is_checked()
                assert page.locator('#readerBody').text_content() == SAMPLE_ARTICLE

                # 2. Lexicon Home -> 지역별 | 혼동 비교 mode switch -> Character index -> Back
                page.evaluate('''() => {
                    ['stage-1', 'stage-3', 'gate-stage-1', 'market-stage-4'].forEach(id => LexiconRuntime.visitStage(id));
                    GameFlow.showWords();
                }''')
                assert page.locator('#wordsModeBar').is_visible()
                assert_touch_targets(page, '#wordsModeBar button:visible')
                if browser_name == 'webkit' and width == 375:
                    page.screenshot(path=str(OUT / '03-lexicon-home-modes-webkit-375.png'), full_page=True)

                page.locator('#wordsModeBar [data-lexicon-mode="confusion"]').click()
                assert page.locator('#wordsChapterBar').is_hidden()
                assert page.locator('.lexiconConfRow').count() >= 8
                assert page.locator('.lexiconCharChip').count() >= 20
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                assert_touch_targets(page, '.lexiconConfRow:visible, .lexiconCharChip:visible')
                if browser_name == 'webkit' and width == 375:
                    page.screenshot(path=str(OUT / '04-confusion-home-webkit-375.png'), full_page=True)

                # Character index jump (然 -> 固然)
                page.locator('.lexiconCharChip', has_text='固然').click()
                assert page.locator('#wordsTitle').inner_text() == '양보와 지속'
                assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == '固然'
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

                # Back returns to confusion-home
                page.click('#wordsBackBtn')
                assert page.locator('.lexiconConfRow').count() >= 8

                # 3. Word detail -> 혼동 비교 cross-link (通過)
                page.evaluate('LexiconRuntime.open({ word: "通過" })')
                assert page.locator('#wordsTitle').inner_text() == '通過'
                bridge_btn = page.locator('.lexiconConfBridgeBtn')
                assert bridge_btn.is_visible()
                bridge_btn.click()
                assert page.locator('#wordsTitle').inner_text() == '경로와 경계'
                assert page.locator('.lexiconConfTab[aria-pressed="true"]').inner_text() == '通過'
                page.click('#wordsBackBtn')
                assert page.locator('#wordsTitle').inner_text() == '通過'

                assert not errors, f'{browser_name} {width}x{height} pageerrors: {errors}'
                assert not missing, f'{browser_name} {width}x{height} 404s: {missing}'
                context.close()
            browser.close()
            print(f'PASS {browser_name}: lexicon confusion atlas & reader bridge (375x812, 320x568)')
finally:
    server.shutdown()
