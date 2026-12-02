"""Mobile browser smoke for playtest.html chapter launcher and storage isolation."""
import http.server
import json
import os
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def translate_path(self, request_path):
        request_path = request_path.split("?", 1)[0]
        prefix = "/chinese-word-tactics/"
        return str(ROOT / (request_path[len(prefix):] if request_path.startswith(prefix) else "__missing__"))


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{server.server_port}/chinese-word-tactics/"

SENTINEL_KEY = "chinese-word-tactics-journey-v1"
SENTINEL_VAL = json.dumps({"seenStories": ["prologue-departure"], "completedStages": ["stage-0"], "completedMilestones": [], "acknowledgedNodes": [], "stageOutcomes": {}, "lastLocation": None})

errors = []
missing = []
try:
    with sync_playwright() as playwright:
        launch = {"args": ["--no-sandbox"]}
        if os.environ.get("CHROMIUM_PATH"):
            launch["executable_path"] = os.environ["CHROMIUM_PATH"]
        browser = playwright.chromium.launch(**launch)
        context = browser.new_context(
            viewport={"width": 375, "height": 812},
            device_scale_factor=1,
            is_mobile=True,
            has_touch=True,
        )
        page = context.new_page()
        page.set_default_timeout(6000)
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("response", lambda res: missing.append(res.url)
                if res.status >= 400 and "favicon" not in res.url else None)

        # Seed real localStorage sentinel on the same origin.
        page.goto(BASE + "playtest.html")
        page.evaluate("([k, v]) => localStorage.setItem(k, v)", [SENTINEL_KEY, SENTINEL_VAL])

        # Verify playtest.html mobile layout & touch targets.
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        heights = page.locator("a.entryLink").evaluate_all("els => els.map(e => e.getBoundingClientRect().height)")
        assert len(heights) >= 8 and min(heights) >= 44

        # 1. Chapter 1 world entry
        page.locator('[data-playtest-link="chapter1-world"]').click()
        page.locator("#worldView").wait_for(state="visible")
        assert page.evaluate("PlaytestMode.active === true && PlaytestMode.presetId === 'chapter1-world'")
        assert page.evaluate("k => localStorage.getItem(k)", SENTINEL_KEY) == SENTINEL_VAL

        # Menu shows playtest switch/reset box and returns cleanly to playtest.html.
        page.locator("#worldMenu").click()
        page.locator("#playtestSwitchBtn").wait_for(state="visible")
        page.locator("#playtestSwitchBtn").click()
        page.wait_for_url("**/playtest.html")

        # 2. North Forest entry
        page.locator('[data-playtest-link="north-forest"]').click()
        page.locator("#worldView").wait_for(state="visible")
        page.locator(".worldInnMarker").wait_for(state="visible")
        assert page.evaluate("NorthForestWorld.hasNewBoardQuest() === true")
        assert page.evaluate("k => localStorage.getItem(k)", SENTINEL_KEY) == SENTINEL_VAL

        # 3. Chapter 2 world entry (Council 01 & Border 01 both immediately enterable, Inn marker visible & 1-tap)
        page.goto(BASE + "playtest.html")
        page.locator('[data-playtest-link="chapter2-world"]').click()
        page.locator("#worldView").wait_for(state="visible")
        page.locator(".worldInnMarker").wait_for(state="visible")
        page.locator(".worldInnMarker").click()
        page.locator("#innLobbyView").wait_for(state="visible")
        page.locator("#innLobbyBack").click()
        page.locator("#worldView").wait_for(state="visible")
        page.locator('.regionCard[data-region-id="council-town"]').click()
        assert page.locator("#worldPlaceGo").is_enabled()
        page.locator("#worldPlaceClose").click()
        page.locator('.regionCard[data-region-id="border-village"]').click()
        assert page.locator("#worldPlaceGo").is_enabled()
        page.locator("#worldPlaceClose").click()
        assert page.evaluate("k => localStorage.getItem(k)", SENTINEL_KEY) == SENTINEL_VAL

        # 4. Academic Tower 5-floor hub (all rooms unlocked across Floors 1-4)
        page.goto(BASE + "playtest.html")
        page.locator('[data-playtest-link="academic-tower"]').click()
        page.locator("#academicTowerView").wait_for(state="visible")
        assert page.locator(".academicFloorTab").count() == 5

        # Floor 2 -> 2-1 available, 2-3 available
        page.locator('.academicFloorTab[data-floor="2"]').click()
        assert page.locator('[data-room-id="academic-tower-turn-03d-concession"]').get_attribute("data-state") == "available"
        assert page.locator('[data-room-id="academic-tower-turn-03b-ran-village"]').get_attribute("data-state") == "available"

        # Floor 3 -> 3-3 free v0.3 study + 3-4 04A visible & available (post-rain)
        page.locator('.academicFloorTab[data-floor="3"]').click()
        assert page.locator('[data-room-id="academic-tower-turn-04b-er-progression"]').get_attribute("data-state") == "available"
        assert page.locator('[data-room-id="academic-tower-turn-04a-er-family"]').get_attribute("data-state") == "available"

        # Floor 4 -> 4-1 available
        page.locator('.academicFloorTab[data-floor="4"]').click()
        assert page.locator('[data-room-id="academic-tower-turn-03c-epistemic"]').get_attribute("data-state") == "available"

        # Click into 4-1 intro story, verify real localStorage sentinel is STILL untouched.
        page.locator('[data-room-id="academic-tower-turn-03c-epistemic"]').click()
        page.locator("#storyView").wait_for(state="visible")
        assert page.evaluate("k => localStorage.getItem(k)", SENTINEL_KEY) == SENTINEL_VAL

        # Verify normal index.html (without ?playtest) still reads real sentinel and disables playtest.
        page.goto(BASE)
        page.wait_for_function("!!window.GameFlow && !!window.PlaytestMode")
        assert page.evaluate("PlaytestMode.active === false")
        assert page.evaluate("GameFlow.progress().completedStages") == ["stage-0"]
        assert page.evaluate("GameFlow.progress().seenStories") == ["prologue-departure"]
        stored_after = json.loads(page.evaluate("k => localStorage.getItem(k)", SENTINEL_KEY))
        assert stored_after["completedStages"] == ["stage-0"]
        assert stored_after["seenStories"] == ["prologue-departure"]

        browser.close()
finally:
    server.shutdown()

assert not errors, f"Page errors: {errors}"
assert not missing, f"Missing assets: {missing}"
print("PASS: playtest launcher and storage isolation verified on mobile viewport")
