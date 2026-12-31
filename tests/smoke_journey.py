"""Browser regression suite. Requires Python Playwright and the selected browser.
Run: python tests/smoke_journey.py
Optional: CHROMIUM_PATH=/path/to/chromium; TEST_OUTPUT=/path/to/screenshots
BROWSER_TEST_MODE=memory renders without navigation using a test-only storage fixture.
The server is local-only and serves the repository under /chinese-word-tactics/.
"""
import base64
import mimetypes
import re
from urllib.parse import urlparse
import http.server
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = Path(os.environ.get('TEST_OUTPUT', '/tmp/chinese-word-tactics-tests'))
OUT.mkdir(parents=True, exist_ok=True)

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass
    def translate_path(self, path):
        # Test the deployed project subpath even if the local checkout has another name.
        path = path.split('?', 1)[0]
        prefix = '/chinese-word-tactics/'
        if path.startswith(prefix):
            path = path[len(prefix):]
        else:
            path = '__missing__'
        return str(ROOT / path)

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/chinese-word-tactics/'
MEMORY = os.environ.get('BROWSER_TEST_MODE') == 'memory'
KEY = 'chinese-word-tactics-journey-v1'
LEGACY = 'chufa-tutorial-v03'
SOLVER = r'''() => {
  const st = current(), start = initialState(st), signature = s => JSON.stringify([s.hero,s.phase,s.stone,s.crossed,s.entry]);
  const tile = p => st.grid[p[0]]?.[p[1]], d = (a,b) => Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
  const same = (a,b) => a[0]===b[0]&&a[1]===b[1], k = locate(st.grid,'K');
  const queue = [[start,[]]], visited = new Set([signature(start)]);
  for(let cursor=0;cursor<queue.length;cursor++) {
    const [s,path]=queue[cursor];
    if(tile(s.hero)==='E'&&(!st.win.includes('stone')||s.stone)&&(!st.win.includes('crossed')||s.crossed))return path;
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1],...(st.wolf?[[0,0]]:[])]) {
      const waiting=dr===0&&dc===0, p=[s.hero[0]+dr,s.hero[1]+dc], ch=tile(p);
      if(!ch||['#','K','X'].includes(ch)||(ch==='G'&&!s.stone))continue;
      const phase=st.wolf?(s.phase+1)%st.wolf.cycle.length:s.phase;
      if(st.wolf&&(d(p,st.wolf.cycle[s.phase])<=st.wolf.radius||d(p,st.wolf.cycle[phase])<=st.wolf.radius))continue;
      const n=JSON.parse(JSON.stringify(s)); n.hero=p; n.phase=phase;
      if(k&&d(p,k)===1)n.stone=true;
      if(st.ruin&&!waiting) {
        const portals=st.ruin.portals;
        if(ch==='R'&&tile(s.hero)!=='R'){const i=portals.findIndex(q=>same(q,s.hero));n.entry=i<0?null:i;}
        if(tile(s.hero)==='R'&&ch!=='R'){const i=portals.findIndex(q=>same(q,p));if(s.entry!==null&&i>=0&&i!==s.entry)n.crossed=true;n.entry=null;}
      }
      const id=signature(n); if(visited.has(id))continue;visited.add(id);queue.push([n,[...path,waiting?'wait':p]]);
    }
  }
  throw Error('No solution');
}'''

def assert_view(page, view):
    assert page.locator('.appView:visible').count() == 1
    assert page.locator(f'#{view}View').is_visible()

def enter_from_title(page):
    assert_view(page, 'landing')
    page.locator('#landingPrimary').click()

def finish_current_story(page):
    for _ in range(20):
        if not page.locator('#storyView').is_visible():
            return
        old = page.locator('#storyTitle').inner_text()
        page.locator('#storyNext').click()
        if page.locator('#storyTitle').inner_text() != old:
            return
    raise AssertionError('Story did not finish')

def solve(page):
    actions = page.evaluate(SOLVER)
    if not page.evaluate('selected'):
        page.locator('.cell:has(.hero)').click()
    cols = page.evaluate('current().grid[0].length')
    for action in actions:
        if action == 'wait':
            page.locator('#waitBtn').click()
        else:
            page.locator('#grid .cell').nth(action[0] * cols + action[1]).click()
    page.locator('#flowNext').wait_for(state='visible')
    return len(actions)

def memory_document(seed):
    """No network/navigation: inline original assets and substitute a test-only Storage fixture.
    This mode tests DOM/flow behavior, not native storage persistence or HTTP delivery.
    """
    assets = {}
    for path in (ROOT / 'icons').rglob('*.svg'):
        assets[str(path.relative_to(ROOT))] = 'data:image/svg+xml;base64,' + base64.b64encode(path.read_bytes()).decode()
    html = (ROOT / 'index.html').read_text()
    def local_path(raw, base=ROOT):
        return (base / urlparse(raw).path).resolve()
    def stylesheet(match):
        path = local_path(match.group(1))
        assert path.is_file(), path
        css = path.read_text()
        def url_rewrite(found):
            target = local_path(found.group(1), path.parent)
            assert target.is_relative_to(ROOT) and target.is_file(), target
            mime = mimetypes.guess_type(target.name)[0] or 'application/octet-stream'
            return f'url("data:{mime};base64,' + base64.b64encode(target.read_bytes()).decode() + '")'
        css = re.sub(r'url\([\"\']?([^\)\"\']+)[\"\']?\)', url_rewrite, css)
        return '<style>' + css + '</style>'
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', stylesheet, html)
    def script(match):
        path = local_path(match.group(1))
        assert path.is_file(), path
        return '<script>' + path.read_text() + '</script>'
    html = re.sub(r'<script src="([^"]+)"></script>', script, html)
    html = re.sub(r'src="\./(icons/[^\"]+)"', lambda match: 'src="' + assets[match.group(1).split('?', 1)[0]] + '"', html)
    fixture = r"""<base href="https://example.invalid/chinese-word-tactics/"><script>
    (()=>{
      const data = new Map(Object.entries(SEED));
      Object.defineProperty(window,'localStorage',{configurable:true,value:{
        getItem:k=>data.has(k)?data.get(k):null,setItem:(k,v)=>data.set(String(k),String(v)),
        removeItem:k=>data.delete(k),clear:()=>data.clear(),key:i=>Array.from(data.keys())[i]||null,
        get length(){return data.size}
      }});
      const assets=ASSETS, src=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
      Object.defineProperty(HTMLImageElement.prototype,'src',{...src,set(value){
        const key=String(value).replace(/^.*?icons\//,'icons/').split('?')[0];
        src.set.call(this,assets[key]||value);
      }});
    })();</script>""".replace('SEED',json.dumps(seed)).replace('ASSETS',json.dumps(assets))
    return html.replace('<head>', '<head>' + fixture)

def reload_app(page, context):
    if not MEMORY:
        page.reload(); return page
    seed=page.evaluate('Object.fromEntries(Array.from({length:localStorage.length},(_,i)=>{const k=localStorage.key(i);return [k,localStorage.getItem(k)]}))')
    page.close()
    new_page=context.new_page()
    new_page.set_default_timeout(5000)
    new_page.on('pageerror', lambda error: errors.append(str(error)))
    new_page.set_content(memory_document(seed))
    return new_page

results=[]
def passed(name):
    results.append(name)
    print('PASS:', name, flush=True)

try:
    with sync_playwright() as pw:
        executable = os.environ.get('CHROMIUM_PATH')
        launch = {'args': ['--no-sandbox']}
        if executable:
            launch['executable_path'] = executable
        engine = os.environ.get('PLAYWRIGHT_BROWSER', 'chromium')
        browser = getattr(pw, engine).launch(**(launch if engine == 'chromium' else {}))
        context = browser.new_context(viewport={'width':375,'height':812}, device_scale_factor=1, is_mobile=True, has_touch=True)
        page = context.new_page(); errors=[]; missing=[]
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.on('response', lambda response: missing.append(response.url) if response.status>=400 and 'favicon' not in response.url else None)
        page.set_default_timeout(5000)
        (page.set_content(memory_document({})) if MEMORY else page.goto(URL)); page.wait_for_function('!!window.GameFlow')
        assert_view(page,'landing'); assert page.locator('#landingTitle').inner_text()=='따라온 단어들'
        assert page.locator('#landingPrimary').inner_text()=='여행 시작'; assert page.locator('#landingMenu').is_visible()
        enter_from_title(page)
        assert_view(page,'story'); assert page.locator('#storyKo').is_hidden(); assert page.locator('#storySkip').is_hidden()
        assert page.locator('#storyPortrait').is_hidden()
        page.locator('#storyTranslate').click(); assert page.locator('#storyKo').is_visible()
        page.screenshot(path=str(OUT/'story-375.png'))
        page.locator('#storyNext').click(); assert page.locator('#storyKo').is_hidden()
        assert page.locator('#storyPortrait').is_visible()
        assert page.locator('#storyPortrait').get_attribute('data-speaker') == 'boy'
        page.locator('#storyPrev').click(); assert page.locator('#storyCount').inner_text()=='1 / 4'
        page.locator('#storyNext').click(); page=reload_app(page, context); assert page.locator('#landingPrimary').inner_text()=='이어서 여행하기'
        enter_from_title(page); assert page.locator('#storyCount').inner_text()=='2 / 4'
        assert page.evaluate('GameFlow.progress().seenStories.length')==0
        passed('title entry, fresh story, translation reset, previous beat and refresh resume')
        page.locator('#storyMenu').click(); page.locator('#flowJourney').click(); assert_view(page,'journey')
        assert page.locator('[data-node-id="stage:stage-1"]').is_disabled()
        first_stage = page.locator('[data-node-id="stage:stage-0"]')
        assert first_stage.locator('.journeyNodeTitle').inner_text() == '마을 밖으로'
        assert first_stage.locator('.journeyNodeTerms').inner_text() == '出發'
        assert first_stage.locator('.journeyType').inner_text() == '스테이지'
        assert '스테이지' in first_stage.get_attribute('aria-label')
        assert 58 <= first_stage.bounding_box()['height'] < 76
        assert page.locator('.journeyChapter[open]').count() == 1
        assert page.locator('.journeyLockedGroup:not([open])').count() > 0

        locked_toggle = page.evaluate('''() => {
          const group = [...document.querySelectorAll('.journeyLockedGroup')]
            .find(item => item.querySelector('.journeyLockedSummary').offsetParent !== null);
          const summary = group?.querySelector('.journeyLockedSummary');
          const nodes = [...(group?.querySelectorAll('.journeyNode') || [])];
          if (!group || !summary || !nodes.length) return { opened: false, closed: false };
          summary.click();
          const opened = group.open && nodes[0].offsetParent !== null;
          summary.click();
          return { opened, closed: !group.open };
        }''')
        assert locked_toggle == { 'opened': True, 'closed': True }

        page.screenshot(path=str(OUT/'journey-titles-375.png'))
        page.locator('[data-journey-filter="stage"]').click()
        assert page.locator('.journeyNode').count() == page.evaluate('JourneyProgress.nodes(GameFlow.progress()).filter(node => node.type === "stage").length')
        page.locator('[data-journey-filter="story"]').click()
        assert page.locator('.journeyNode').count() == page.evaluate('JourneyProgress.nodes(GameFlow.progress()).filter(node => node.type === "story").length')
        page.locator('#journeyContinue').click(); assert page.locator('#storyCount').inner_text()=='2 / 4'
        finish_current_story(page); assert_view(page,'tutorial')
        passed('journey filters, future locks, story exit and continuation')
        # The entire first-play campaign uses real grid taps, not direct wins.
        paths=[]
        for index in range(6):
            assert page.evaluate('current().id')==f'stage-{index}'
            paths.append(solve(page)); page.locator('#flowNext').click()
        assert_view(page,'story'); assert page.locator('#storyTitle').inner_text()=='숲 너머의 목소리'
        finish_current_story(page); assert page.locator('#storyTitle').inner_text()=='길가의 행상인'
        assert page.locator('#storyPortrait').is_hidden()
        page.locator('#storyNext').click()
        assert page.locator('#storyPortrait').is_visible()
        assert page.locator('#storyPortrait').get_attribute('data-speaker') == 'merchant'
        page.screenshot(path=str(OUT/'merchant-story-375.png'))
        finish_current_story(page); assert_view(page,'world')
        assert page.evaluate('GameFlow.progress().completedStages.length')==6
        assert page.evaluate('GameFlow.progress().seenStories.length')==3
        passed(f'first-play: departure → six solved stages {paths} → two stories → world')
        page.screenshot(path=str(OUT/'world-375.png'))
        assert page.locator('#worldContinue').is_hidden()
        assert page.locator('#worldHint').count() == 0
        world_layout = page.evaluate('''() => {
          const box = element => element.getBoundingClientRect().toJSON();
          const map = document.querySelector('#worldRegions');
          const header = document.querySelector('#worldView .globalNavHeader');
          const menu = document.querySelector('#worldMenu');
          const markers = [...map.querySelectorAll('.regionCard')].map(card => ({
            id: card.dataset.regionId,
            box: box(card),
          }));
          return {
            viewport: {width: innerWidth, height: innerHeight},
            document: {width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight},
            map: box(map), header: box(header), menu: box(menu), markers,
          };
        }''')
        assert world_layout['document']['width'] <= world_layout['viewport']['width']
        assert world_layout['document']['height'] - world_layout['viewport']['height'] <= 96, world_layout
        assert world_layout['header']['height'] >= 44
        assert world_layout['menu']['width'] >= 44 and world_layout['menu']['height'] >= 44
        assert len(world_layout['markers']) == len(page.evaluate('WORLD.regions'))
        for marker in world_layout['markers']:
            box = marker['box']; map_box = world_layout['map']
            assert box['width'] >= 44 and box['height'] >= 44, marker
            assert box['x'] >= map_box['x'] and box['x'] + box['width'] <= map_box['x'] + map_box['width'], marker
            assert box['y'] >= map_box['y'] and box['y'] + box['height'] <= map_box['y'] + map_box['height'], marker
        print('WORLD_LAYOUT:', json.dumps(world_layout, ensure_ascii=False), flush=True)
        passed('375x812 world map keeps every 44px+ place marker in-map and exposes the global menu at the top')

        locked_tower = page.locator('[data-region-id="academic-tower"]')
        assert locked_tower.is_enabled()
        assert locked_tower.get_attribute('aria-disabled') is None
        locked_label = locked_tower.get_attribute('aria-label')
        assert '잠긴 장소' in locked_label and '조건 확인' in locked_label, locked_label
        locked_tower.click()
        assert_view(page, 'world')
        assert page.locator('#worldPlaceLockReason').is_visible()
        assert '장인골 W7' in page.locator('#worldPlaceLockReason').inner_text()
        assert page.locator('#worldPlaceGo').count() == 0
        locked_go = page.locator('#worldPlaceLockedGo')
        assert locked_go.is_disabled()
        assert locked_go.inner_text() == '조건 미충족'
        assert locked_go.get_attribute('aria-describedby') == 'worldPlaceLockReason'
        page.locator('#worldPlaceClose').click()

        locked_tower.focus()
        page.keyboard.press('Enter')
        assert page.locator('#worldPlaceLockReason').is_visible()
        assert page.locator('#worldPlaceLockedGo').is_disabled()
        assert_view(page, 'world')
        page.locator('#worldPlaceClose').click()
        passed('locked place opens condition information by pointer and keyboard without exposing an enabled entry action')

        page.locator('[data-region-id="gate-town"]').click()
        assert page.locator('#worldPlaceGo').is_visible()
        page.locator('#worldPlaceGo').click()
        assert_view(page,'story'); assert page.locator('#storyTitle').inner_text()=='관문에 도착하다'
        finish_current_story(page); assert_view(page,'tutorial'); assert page.evaluate('current().id')=='gate-stage-1'
        page.screenshot(path=str(OUT/'gate-g1-375.png'))
        cols=page.evaluate('current().grid[0].length')
        for idx in [27,22,17,22,27]: page.locator('#grid .cell').nth(idx).click()
        assert page.evaluate('state.entered') and not page.evaluate('state.exited')
        assert '路標還沒看' in page.locator('#status').inner_text()
        for idx in [22,17,18,13]: page.locator('#grid .cell').nth(idx).click()
        assert page.locator('#inspectBtn').inner_text() == '길표지 살펴보기'
        assert page.locator('#inspectBtn').is_enabled()
        page.locator('#inspectBtn').click()
        assert page.evaluate('state.inspected'); assert '北門' in page.locator('#sheet').inner_text()
        page.locator('#sheet button').click()
        for idx in [18,17,22,27]: page.locator('#grid .cell').nth(idx).click()
        page.locator('#flowNext').wait_for(state='visible'); assert page.evaluate('state.exited')
        page.locator('#flowNext').click(); assert page.locator('#storyTitle').inner_text()=='관문에 울린 종소리'
        finish_current_story(page); assert_view(page,'story')
        assert page.locator('#storyTitle').inner_text()=='종소리는 어디까지 들릴까'
        assert page.evaluate('GameFlow.progress().completedStages.length')==7
        assert page.evaluate('GameFlow.progress().seenStories.length')==5
        page.evaluate('GameFlow.showJourney()')
        gate_progress = page.locator('.journeyRegion').filter(has_text='길목').inner_text()
        gate_story_count = page.evaluate('JourneyContent.JOURNEY.flatMap(chapter => chapter.sections).find(section => section.id === "gate-town").sequence.filter(node => node.type === "story").length')
        assert '스테이지 1/7' in gate_progress and f'이야기 2/{gate_story_count}' in gate_progress
        page.evaluate('GameFlow.showWorld()')
        passed('gate-town G1: region choice → story → enter/inspect/exit → next story')
        before=page.evaluate('localStorage.getItem("'+KEY+'")'); legacy_before=page.evaluate('localStorage.getItem("'+LEGACY+'")')
        page.evaluate('GameFlow.showJourney()'); page.locator('[data-journey-filter="all"]').click()
        current_action = page.locator('.journeyNode[data-current="true"] .journeyNodeAction')
        replay_action = page.locator('.journeyNode[data-state="complete"]:not([data-current="true"]) .journeyNodeAction').first
        assert current_action.get_attribute('data-icon') == 'continue'
        assert replay_action.get_attribute('data-icon') == 'replay'
        assert current_action.inner_text() == '' and replay_action.inner_text() == ''
        assert '진행 중 · 이어서 ' in current_action.locator('xpath=../..').get_attribute('aria-label')
        assert '완료 · 다시 ' in replay_action.locator('xpath=../..').get_attribute('aria-label')
        assert page.locator('.journeyNodeNow').count() == 0
        icon_metrics = current_action.evaluate('''element => {
          const style = getComputedStyle(element);
          return { width: style.width, height: style.height, webkitMask: style.webkitMaskImage, mask: style.maskImage };
        }''')
        assert icon_metrics['width'] == '19px' and icon_metrics['height'] == '19px'
        assert icon_metrics['webkitMask'].startswith('url(') or icon_metrics['mask'].startswith('url('), icon_metrics
        page.screenshot(path=str(OUT/'journey-375.png'),full_page=True)
        page.locator('.journeyChapter[data-chapter-id="prologue"] > .journeyChapterSummary').click()
        page.locator('[data-node-id="story:prologue-departure"]').click(); assert page.locator('#storySkip').is_visible()
        page.locator('#storySkip').click(); assert_view(page,'journey')
        for index in range(6):
            page.locator(f'[data-node-id="stage:stage-{index}"]').click(); solve(page)
            assert page.locator('#flowNext').inner_text()=='여정으로'
            page.locator('#flowNext').click(); assert_view(page,'journey')
        assert page.evaluate('localStorage.getItem("'+KEY+'")')==before
        assert page.evaluate('localStorage.getItem("'+LEGACY+'")')==legacy_before
        passed('all six replay completions and story reread leave both campaign saves unchanged')
        page.evaluate('GameFlow.playStage("stage-5",{mode:"replay"})')
        state_before=page.evaluate('JSON.stringify(state)')
        page.locator('#waitBtn').click(); assert page.evaluate('state.turn')==1
        page.locator('#undoBtn').click(); assert page.evaluate('JSON.stringify(state)')==state_before
        page.locator('#words button').first.click(); assert page.locator('#sheet .pinyin').inner_text(); page.locator('#sheet button').click()
        assert page.locator('#inspectBtn').inner_text() == '살펴보기'
        assert page.locator('#inspectBtn').is_hidden()
        page.locator('.cell:has(.wolf)').click(); wolf_sheet = page.locator('#sheet').inner_text()
        assert '위험 범위' in wolf_sheet and '행동할 때마다' in wolf_sheet
        assert '다음 행동' not in wolf_sheet and '여기서 기다림' not in wolf_sheet and '로 이동' not in wolf_sheet
        assert not page.evaluate('inspect')
        page.locator('#sheet button').click()
        page.evaluate('''key => localStorage.setItem(key, JSON.stringify({
          stageIndex, state, history, selected, inspect: true, completed: [...completed]
        }))''', LEGACY)
        page = reload_app(page, context); page.wait_for_function('!!window.GameFlow && typeof inspect !== "undefined"')
        assert not page.evaluate('inspect')
        passed('waiting, undo, word cards and direct wolf inspection remain functional without an inspect mode')
        for stage_id, positions in [('stage-4',[27,22,17]),('stage-2',[27,22,17])]:
            page.evaluate('(id)=>GameFlow.playStage(id,{mode:"replay"})',stage_id)
            for cell in positions[:2]: page.locator('#grid .cell').nth(cell).click()
            snapshot=page.evaluate('JSON.stringify(state)')
            page.locator('#grid .cell').nth(positions[2]).click()
            assert page.evaluate('JSON.stringify(state)')==snapshot
            assert page.locator('#status').get_attribute('class')=='status bad'
            assert page.locator('.hero').get_attribute('data-mood')=='panic'
        passed('thorns and wolf danger reject moves without spending a turn; reaction still appears')
        # An old completion callback must not open a sheet after navigating away.
        page.evaluate('GameFlow.playStage("stage-0",{mode:"replay"})')
        page.locator('.cell:has(.hero)').click()
        page.locator('#grid .cell').nth(7).click(); page.locator('#grid .cell').nth(4).click()
        page.evaluate('document.querySelectorAll("#grid .cell")[1].click();GameFlow.showJourney()')
        page.wait_for_timeout(180); assert_view(page,'journey'); assert not page.locator('#scrim').is_visible()
        passed('completion timer is cancelled on navigation')
        for width,height in [(360,640),(375,667),(390,844)]:
            page.set_viewport_size({'width':width,'height':height})
            page.evaluate('GameFlow.playStory("chapter1-roadside-merchant",{mode:"replay"})')
            for _ in range(4): page.locator('#storyNext').click()
            page.locator('#storyTranslate').click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            rect=page.locator('#storyNext').bounding_box(); assert rect['y']+rect['height']<=height
            assert rect['height']>=44
            page.screenshot(path=str(OUT/f'story-{width}x{height}.png'))
            page.evaluate('GameFlow.showJourney()'); assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        passed('360–390px layouts: no horizontal overflow and 44px+ story actions in viewport')
        # Existing graduate with old-key-only data continues through the title into new stories.
        old=json.loads(legacy_before); old['completed']=[f'stage-{i}' for i in range(6)]
        page.evaluate('([k,v])=>{localStorage.clear();localStorage.setItem(k,v)}',[LEGACY,json.dumps(old)])
        page=reload_app(page, context); assert page.locator('#landingPrimary').inner_text()=='이어서 여행하기'
        enter_from_title(page); assert_view(page,'story'); assert page.locator('#storyTitle').inner_text()=='숲 너머의 목소리'
        assert page.evaluate('GameFlow.progress().seenStories.length')==0
        passed('old-key-only graduate keeps all clears and continues into the unseen epilogue from title')
        # Legacy partial campaign: title resume must restore its original exact tactical position.
        partial={'stageIndex':0,'state':{'hero':[2,1],'phase':0,'stone':False,'crossed':False,'entry':None,'turn':1},'history':[],'selected':True,'inspect':False,'completed':[]}
        page.evaluate('([k,v])=>{localStorage.clear();localStorage.setItem(k,v)}',[LEGACY,json.dumps(partial)])
        page=reload_app(page, context); assert page.locator('#landingPrimary').inner_text()=='이어서 여행하기'
        enter_from_title(page); assert_view(page,'tutorial'); assert page.evaluate('state.hero')==[2,1]
        page.evaluate('GameFlow.showJourney()'); page.locator('[data-journey-filter="all"]').click()
        page.locator('[data-node-id="stage:stage-0"]').click(); solve(page); page.locator('#flowNext').click()
        page.locator('#journeyContinue').click(); assert page.evaluate('state.hero')==[2,1]
        assert page.evaluate('GameFlow.progress().completedStages.length')==0
        passed('replay of an open unfinished stage does not complete it or lose campaign position')
        page.evaluate("""() => {
          const story=JourneyContent.STORIES['prologue-departure'];
          story.beats=Array.from({length:15},()=>({speaker:'boy',zh:'路還很長。'.repeat(45),ko:'길은 아직 멀다. '.repeat(45)}));
          GameFlow.playStory(story.id);
        }""")
        page.locator('#storyTranslate').click()
        rect=page.locator('#storyNext').bounding_box()
        assert rect['y']+rect['height']<=page.viewport_size['height']
        for _ in range(14): page.locator('#storyNext').click()
        assert page.locator('#storyCount').inner_text()=='15 / 15'
        assert page.evaluate('GameFlow.progress().seenStories.length')==0
        passed('15-beat long-text fixture stays operable and is not marked seen merely on its last beat')
        page.evaluate('GameFlow.showJourney()')
        page.locator('#journeyReset').click()
        assert '튜토리얼 스테이지' in page.locator('#sheet').inner_text()
        assert page.locator('#flowResetConfirm').inner_text()=='처음부터 시작'
        page.locator('#flowResetCancel').click(); assert not page.locator('#scrim').is_visible()
        passed('journey reset has an explicit destructive confirmation and cancel path')
        if not MEMORY:
            page.locator('#journeyReset').click(); page.locator('#flowResetConfirm').click()
            page.wait_for_function('!!window.GameFlow && !document.querySelector("#landingView").hidden')
            assert_view(page,'landing'); assert page.locator('#landingPrimary').inner_text()=='여행 시작'
            assert page.evaluate('GameFlow.progress().completedStages.length')==0
            reset_tactical = json.loads(page.evaluate('localStorage.getItem("chufa-tutorial-v03")'))
            reset_world = json.loads(page.evaluate('localStorage.getItem("chinese-word-tactics-world-v1")'))
            assert reset_tactical['completed'] == []
            assert reset_world == {'visited': [], 'completedMilestones': []}
            page.locator('#landingPrimary').click(); assert_view(page,'story'); assert page.locator('#storyTitle').inner_text()=='고향을 떠나다'
            passed('journey reset clears all campaign saves, returns to title, and restarts at P-01')
        page.evaluate("""() => {
          Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(){throw Error('denied')},setItem(){throw Error('full')}}});
          GameFlow.playStory('prologue-departure');
        }""")
        assert page.locator('#flowNotice').is_visible()
        page.locator('#storyNext').click()
        departure_beats = page.evaluate('JourneyContent.STORIES["prologue-departure"].beats.length')
        assert page.locator('#storyCount').inner_text() == f'2 / {departure_beats}'
        passed('storage failures are visible and story still advances in memory')
        assert not errors, errors
        assert not missing, missing
        passed('no JavaScript exceptions; all static relative assets resolved' if MEMORY else 'no JavaScript exceptions or missing project-subpath resources')
        context.close(); browser.close()
finally:
    server.shutdown()
(OUT/'results.json').write_text(json.dumps({'mode':'memory-fixture' if MEMORY else 'http', 'passed':results},ensure_ascii=False,indent=2))
print(f'{len(results)} browser checks passed. Screenshots: {OUT}')
