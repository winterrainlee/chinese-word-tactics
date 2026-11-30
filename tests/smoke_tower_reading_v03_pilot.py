"""Isolated B2+ forward-reading pilot v0.3 smoke. Run: python3 tests/smoke_tower_reading_v03_pilot.py"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
base = os.environ.get('BASE_URL')
url = (base.rstrip('/') + '/tower-reading-v03-pilot/') if base else (root / 'tower-reading-v03-pilot' / 'index.html').as_uri()

with sync_playwright() as p:
    for engine in (p.chromium, p.webkit):
        browser = engine.launch()
        for width, height in ((375, 812), (320, 568)):
            page = browser.new_page(viewport={'width': width, 'height': height})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(url)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')

            for sid in ('floor2-concession', 'floor4-judgment'):
                page.locator(f'[data-study="{sid}"]').click()
                tasks = page.evaluate('(sid) => TowerPilotV03.studies.find(x => x.id === sid).tasks', sid)
                for task in tasks:
                    kind = task['kind']
                    if kind == 'contrast-lab':
                        assert page.locator('.lesson').is_visible()
                        assert page.locator('.learn-tabs button').count() == 4
                        for v in task['variants']:
                            page.locator(f'[data-action="explore"][data-id="{v["id"]}"]').click()
                            assert page.locator('.meaning-bar .meaning').is_visible()
                            assert page.locator('.flow-stage svg').count() == 1
                            assert page.locator('.source-text').inner_text() == v['sentence']
                            assert page.locator('.feedback').count() == 0
                            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                        page.locator('.vocab-drawer summary').click()
                        page.locator('.vocab-chip').first.click()
                        assert page.locator('.vocab-gloss strong').is_visible()
                        page.locator('[data-action="next"]').click()
                        continue

                    if kind == 'forward-clause':
                        # Text-only before answer; flow sign reveals after clicking an option
                        assert page.locator('.flow-stage').count() == 0
                        wrong = next(o for o in task['options'] if o['id'] != task['answer'])
                        page.locator(f'[data-action="answer"][data-id="{wrong["id"]}"]').click()
                        assert page.locator('.feedback.wrong').is_visible()
                        assert page.locator('.flow-stage svg').count() == 1
                        assert page.locator('.source-text').inner_text().endswith('……')
                        page.locator(f'[data-action="answer"][data-id="{task["answer"]}"]').click()
                        assert page.locator('.tail-revealed').is_visible()
                        assert page.locator('.flow-stage svg').count() == 1
                    elif kind == 'in-text-scope':
                        # Text-only before check; flow sign reveals after checking
                        assert page.locator('.flow-stage').count() == 0
                        assert page.locator('[data-action="check-clause"]').is_disabled()
                        wrong_seg = next(seg for seg in task['segments'] if seg.get('id') and seg['id'] != task['answer'])
                        page.locator(f'[data-action="select-clause"][data-id="{wrong_seg["id"]}"]').click()
                        page.locator('[data-action="check-clause"]').click()
                        assert page.locator('.feedback.wrong').is_visible()
                        assert page.locator('.flow-stage svg').count() == 1
                        page.locator(f'[data-action="select-clause"][data-id="{task["answer"]}"]').click()
                        page.locator('[data-action="check-clause"]').click()
                        assert page.locator('.role-legend').is_visible()
                        assert page.locator('.flow-stage svg').count() == 1
                    elif kind == 'reading':
                        assert page.locator('.flow-stage').count() == 0
                        assert page.locator('.source-text mark').count() == 0
                        page.locator(f'[data-action="answer"][data-id="{task["answer"]}"]').click()
                        assert page.locator('.feedback').is_visible()
                        assert page.locator('.flow-stage').count() == 0

                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
                    page.locator('[data-action="next"]').click()

                assert page.locator('.complete').is_visible()
                page.locator('section.complete [data-action="home"]').click()

            if base:
                assert page.evaluate('localStorage.length') == 0
            assert not errors, errors
            page.close()
        browser.close()

print('v0.3 pilot Chromium/WebKit mobile smoke passed')
