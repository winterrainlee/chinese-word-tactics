const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function loadWorld() {
  const context = vm.createContext({ console });
  vm.runInContext(read('src/content.js'), context, { filename: 'content.js' });
  vm.runInContext(read('src/journey-content.js'), context, { filename: 'journey-content.js' });
  vm.runInContext(read('src/world-v06-content.js'), context, { filename: 'world-v06-content.js' });
  vm.runInContext('globalThis.__world = WORLD; globalThis.__journey = JourneyContent; globalThis.__stages = STAGES;', context);
  return context;
}

function readMapBuffer(config) {
  const parts = Array.from({ length: config.count }, (_, index) => {
    const file = `${config.base.replace('./', '')}/${String(index).padStart(2, '0')}.txt`;
    return read(file).trim();
  });
  return Buffer.from(parts.join(''), 'base64');
}

test('v0.6 world keeps stable ids while presenting one Three Streams settlement', () => {
  const context = loadWorld();
  const world = context.__world;
  assert.equal(world.origin, '小村');
  assert.equal(world.originNameKo, '작은 마을');
  assert.equal(world.settlement.name, '三溪鎮');
  assert.equal(world.settlement.nameKo, '물길마을');
  assert.equal(world.settlement.mapAssetChunks.base, './images/world/three-streams-map');
  assert.equal(world.settlement.mapAssetChunks.count, 8);
  assert.equal(world.settlement.mapAssetChunks.type, 'image/webp');

  const byId = Object.fromEntries(world.regions.map(region => [region.id, region]));
  assert.equal(byId['gate-town'].name, '關口');
  assert.equal(byId['workshop-town'].name, '工坊谷');
  assert.equal(byId['market-town'].name, '市集');
  assert.equal(byId['council-town'].name, '會議所');
  assert.equal(byId['academic-tower'].name, '學術塔');
  assert.equal(byId['gate-town'].summary, '마을 밖 길로 이어지는 관문이야.');
  assert.equal(byId['workshop-town'].summary, '수차와 공방이 모여 있는 골짜기야.');
  assert.equal(byId['market-town'].summary, '사람과 물건이 모이는 장터야.');
  assert.equal(byId['border-village'].summary, '물길마을 밖으로 이어지는 다음 정착지야.');
  assert.equal(byId['council-town'].summary, '마을 사람들이 함께 의논하는 곳이야.');
  assert.equal(byId['academic-tower'].summary, '오래된 기술과 기록이 모이는 탑이야.');
  assert.equal(byId['border-village'].map.kind, 'outside');
  assert.equal(world.regions.slice(0, 3).map(region => region.id).join(','), 'gate-town,workshop-town,market-town');
});

test('merchant is a middle-aged woman who naturally asks for a hand before introducing Three Streams', () => {
  const context = loadWorld();
  const stories = context.__journey.STORIES;
  assert.equal(stories['prologue-departure'].placeZh, '小村');
  assert.equal(stories['prologue-forest-edge'].beats.at(-1).zh, '有人嗎？可以幫我一下嗎？');
  const merchant = stories['chapter1-roadside-merchant'];
  const merchantText = merchant.beats.map(beat => beat.zh).join('\n');
  assert.match(merchantText, /中年女行商/);
  assert.match(merchantText, /木製手推車/);
  assert.match(merchantText, /可以幫我搭把手嗎/);
  assert.match(merchantText, /為了躲狼/);
  assert.match(merchantText, /你從哪裡來/);
  assert.match(merchantText, /一個小村/);
  assert.match(merchantText, /三溪鎮/);
  assert.match(merchantText, /三條路都通往三溪鎮/);
  assert.match(merchantText, /我要去市集交貨/);
  assert.match(merchantText, /走過橋/);
  assert.match(merchantText, /我……還沒想好/);
  assert.match(merchantText, /慢慢看看吧/);
  assert.equal(merchant.beats.at(-1).speaker, 'boy');
  assert.equal(merchant.beats.at(-1).zh, '接下來……我該做什麼呢？');
  assert.equal(merchant.beats.at(-1).ko, '이제……뭘 하지?');
  assert.match(context.__stages.find(stage => stage.id === 'stage-5').story, /有人嗎？可以幫我一下嗎/);
  assert.equal(stories['gate-arrival'].placeZh, '關口');
  assert.match(stories['gate-arrival'].beats[0].zh, /三溪鎮/);
});

test('watercolor map runs top to bottom and aligns markers to illustrated landmarks', () => {
  const context = loadWorld();
  const byId = Object.fromEntries(context.__world.regions.map(region => [region.id, region]));
  assert.deepEqual([byId['academic-tower'].map.x, byId['academic-tower'].map.y], [26, 46]);
  assert.deepEqual([byId['workshop-town'].map.x, byId['workshop-town'].map.y], [18, 58]);
  assert.deepEqual([byId['council-town'].map.x, byId['council-town'].map.y], [79, 48]);
  assert.deepEqual([byId['market-town'].map.x, byId['market-town'].map.y], [65, 60]);
  assert.deepEqual([byId['gate-town'].map.x, byId['gate-town'].map.y], [50, 80]);
  assert.deepEqual([byId['border-village'].map.x, byId['border-village'].map.y], [50, 91]);
  assert.ok(byId['academic-tower'].map.y < byId['workshop-town'].map.y);
  assert.ok(byId['council-town'].map.y < byId['market-town'].map.y);
  assert.ok(byId['gate-town'].map.y < byId['border-village'].map.y);
  assert.match(byId['border-village'].recommendation, /길목/);
  assert.match(byId['council-town'].recommendation, /장터/);
  assert.match(byId['academic-tower'].lockHint, /장인골 W7.*수리패/);
  assert.equal(byId['academic-tower'].requires, 'story:workshop-finale');
});

test('chunked map data reconstructs a real WebP and preserves useful detail', () => {
  const context = loadWorld();
  const buffer = readMapBuffer(context.__world.settlement.mapAssetChunks);
  assert.ok(buffer.length > 30_000);
  assert.equal(buffer.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(buffer.subarray(8, 12).toString('ascii'), 'WEBP');
});

test('world renderer uses raster art, paper wash, and tappable POI state badges', () => {
  const html = read('index.html');
  assert.ok(html.indexOf('journey-content.js') < html.indexOf('world-v06-content.js'));
  assert.ok(html.indexOf('world-v06-content.js') < html.indexOf('app.js'));
  assert.ok(html.indexOf('view.css') < html.indexOf('world-map-reset.css'));
  assert.match(html, /world\.css\?v=\d{8}-[^"<]+/);
  assert.match(html, /view\.css\?v=\d{8}-[^"<]+/);
  assert.match(html, /world-map-reset\.css\?v=\d{8}-[^"<]+/);
  assert.match(html, /world-v06-content\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /world-runtime\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /journey\.css\?v=\d{8}-[^"<]+/);
  assert.match(html, /journey-runtime\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /name="cwt-build" content="\d{4}-\d{2}-\d{2}-[^"]+"/);

  const runtime = read('src/world-runtime.js');
  assert.doesNotMatch(html, /id="worldHint"/);
  assert.doesNotMatch(runtime, /worldHint|enhanceWorldHint/);
  assert.doesNotMatch(read('src/view.css'), /\.worldHint/);
  assert.doesNotMatch(read('src/world.css'), /\.worldHint/);
  assert.match(runtime, /loadChunkedMap/);
  assert.match(runtime, /new Blob/);
  assert.match(runtime, /villageMapImage/);
  assert.match(runtime, /villageMapWash/);
  assert.match(runtime, /dataset\.regionId/);
  assert.match(runtime, /regionIconWrap/);
  assert.match(runtime, /card\.disabled = false/);
  assert.match(runtime, /card\.removeAttribute\('aria-disabled'\)/);
  assert.doesNotMatch(runtime, /card\.setAttribute\('aria-disabled'/);
  assert.match(runtime, /잠긴 장소\. 눌러서 조건 확인\./);
  assert.match(runtime, /showRegionInfo/);
  assert.match(runtime, /handleRegionClick/);
  assert.match(runtime, /hasVisitedRegion/);
  assert.match(runtime, /hasRegionNews/);
  assert.match(runtime, /regionBadge news/);
  assert.match(runtime, /region\.summary \|\| region\.note/);
  assert.match(runtime, /worldPlaceSummary/);
  assert.match(runtime, /academic-tower-turn-foundation/);
  assert.match(runtime, /'탑으로 돌아가기' : '탑으로 들어가기'/);
  assert.match(runtime, /practiceOnly \? '다시 연습하기' : '이곳으로 가기'/);
  assert.match(runtime, /showRegionPractice\?\.\(region\.id\)/);
  assert.match(runtime, /id="worldPlaceLockReason"/);
  assert.match(runtime, /id="worldPlaceLockedGo" data-action-role="primary" aria-describedby="worldPlaceLockReason" disabled>조건 미충족/);
  assert.doesNotMatch(runtime, /핵심 의뢰를 완료했어/);
  assert.doesNotMatch(runtime, /mapRiverWest/);

  const css = read('src/world.css');
  assert.match(css, /worldRegions\.villageMap/);
  assert.match(css, /saturate\(\.82\)/);
  assert.match(css, /villageMapWash/);
  assert.match(css, /regionBadge/);
  assert.match(css, /regionBadge\.news/);
  assert.match(css, /regionCard\.selected/);

  const reset = read('src/world-map-reset.css');
  assert.match(reset, /display:block!important/);
  assert.match(reset, /grid-template-columns:none!important/);
  assert.match(reset, /grid-column:auto!important/);
  assert.match(reset, /grid-row:auto!important/);
  assert.match(reset, /left:var\(--map-x\)!important/);
  assert.match(reset, /top:var\(--map-y\)!important/);
  assert.match(reset, /regionCard::before/);
});

test('journey view keeps collapsible hierarchy while presenting events as a flat timeline', () => {
  const runtime = read('src/journey-runtime.js');
  assert.match(runtime, /chapterOpenStates/);
  assert.match(runtime, /regionOpenStates/);
  assert.match(runtime, /openStates\.has\(key\) \? openStates\.get\(key\) : defaultOpen/);
  assert.match(runtime, /make\('details', 'journeyChapter'\)/);
  assert.match(runtime, /make\('summary', 'journeyChapterSummary'\)/);
  assert.match(runtime, /make\('details', 'journeyRegion'\)/);
  assert.match(runtime, /make\('summary', 'journeyRegionSummary'\)/);
  assert.match(runtime, /journeyChapterBody/);
  assert.match(runtime, /journeyRegionBody/);

  const css = read('src/journey.css');
  assert.match(css, /journeyChapterBody\{[^}]*margin:[^}]*24px[^}]*border-left:0/);
  assert.match(css, /journeyRegionBody\{[^}]*padding:0;[^}]*border-left:0/);
  assert.match(css, /journeyTimeline>li::before/);
  assert.match(css, /journeyNode\{[^}]*border:0;[^}]*border-radius:0;[^}]*background:transparent/);
  assert.match(css, /journeyChapter\[open\]>\.journeyChapterSummary::before/);
  assert.match(css, /journeyRegion\[open\]>\.journeyRegionSummary::before/);
});
