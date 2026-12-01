const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function loadKeepsakes(progress = {}) {
  const sandbox = {
    GameFlow: { progress: () => progress },
    document: { getElementById: () => null },
    MutationObserver: class { observe() {} },
    window: { addEventListener() {} },
    setTimeout: callback => { callback(); return 1; },
    console
  };
  vm.runInNewContext(read('src/inn-keepsakes-runtime.js'), sandbox, { filename: 'inn-keepsakes-runtime.js' });
  return sandbox.InnKeepsakes;
}

test('pass keepsakes appear only after the route story has actually awarded them', () => {
  const outcomeOnly = {
    stageOutcomes: { 'gate-stage-3': { viaIds: ['west-post'] } }
  };
  assert.deepEqual(Array.from(loadKeepsakes(outcomeOnly).keepsakes(outcomeOnly)), []);

  const awarded = {
    seenStories: ['gate-after-route'],
    stageOutcomes: { 'gate-stage-3': { viaIds: ['west-post'] } }
  };
  assert.deepEqual(
    Array.from(loadKeepsakes(awarded).keepsakes(awarded), item => item.id),
    ['west-pass']
  );
});

test('east and west passage plaques both remain visible when both were received', () => {
  const progress = {
    seenStories: ['gate-after-route'],
    stageOutcomes: { 'gate-stage-3': { viaIds: ['west-post', 'east-post'] } }
  };
  const items = loadKeepsakes(progress).keepsakes(progress);
  assert.deepEqual(Array.from(items, item => item.id), ['west-pass', 'east-pass']);
  assert.deepEqual(Array.from(items, item => item.zh), ['西哨通行牌', '東哨通行牌']);
});

test('cart guide plaque appears only after the G7 reward story', () => {
  const beforeReward = {
    seenStories: ['gate-after-route'],
    stageOutcomes: { 'gate-stage-3': { viaIds: ['west-post'] } }
  };
  assert.deepEqual(Array.from(loadKeepsakes(beforeReward).keepsakes(beforeReward), item => item.id), ['west-pass']);

  const rewarded = {
    seenStories: ['gate-after-route', 'gate-after-convoy'],
    stageOutcomes: { 'gate-stage-3': { viaIds: ['west-post'] } }
  };
  const items = loadKeepsakes(rewarded).keepsakes(rewarded);
  assert.deepEqual(Array.from(items, item => item.id), ['west-pass', 'guide-plaque']);
  assert.equal(items[1].zh, '貨車引路牌');
  assert.equal(items[1].ko, '짐수레 길잡이패');
});

test('workshop repair plaque appears after the workshop finale story', () => {
  const progress = { seenStories: ['workshop-finale'] };
  const items = loadKeepsakes(progress).keepsakes(progress);
  assert.deepEqual(Array.from(items, item => item.id), ['repair-plaque']);
  assert.equal(items[0].zh, '修繕牌');
});

test('Academic Tower observation card appears only after the first research result story', () => {
  const before = { seenStories: ['academic-tower-turn-before-synthesis'] };
  assert.deepEqual(Array.from(loadKeepsakes(before).keepsakes(before), item => item.id), []);

  const after = { seenStories: ['academic-tower-turn-result'] };
  const items = loadKeepsakes(after).keepsakes(after);
  assert.deepEqual(Array.from(items, item => item.id), ['observation-card']);
  assert.equal(items[0].zh, '觀察卡');
  assert.equal(items[0].ko, '관찰 카드');
  assert.equal(items[0].pronunciation, 'ㄍㄨㄢ ㄔㄚˊ ㄎㄚˇ');
});

test('Chapter 2 journey receipt appears on chapter2-complete milestone or departure result story', () => {
  const before = { seenStories: ['chapter2-inn-departure-prep'], completedMilestones: ['chapter1-complete'] };
  assert.deepEqual(Array.from(loadKeepsakes(before).keepsakes(before), item => item.id), []);

  const byMilestone = { completedMilestones: ['chapter2-complete'] };
  const itemsByMilestone = loadKeepsakes(byMilestone).keepsakes(byMilestone);
  assert.deepEqual(Array.from(itemsByMilestone, item => item.id), ['journey-receipt']);
  assert.equal(itemsByMilestone[0].zh, '路程回執');
  assert.equal(itemsByMilestone[0].ko, '여정 확인증');
  assert.equal(itemsByMilestone[0].pronunciation, 'ㄌㄨˋ ㄔㄥˊ ㄏㄨㄟˊ ㄓˊ');
  assert.equal(itemsByMilestone[0].mark, '執');

  const byStory = { seenStories: ['chapter2-border-departure-result'] };
  const itemsByStory = loadKeepsakes(byStory).keepsakes(byStory);
  assert.deepEqual(Array.from(itemsByStory, item => item.id), ['journey-receipt']);
});

test('every keepsake carries exact Han-matched Zhuyin pronunciation', () => {
  const hanCount = text => [...text].filter(ch => /\p{Script=Han}/u.test(ch)).length;
  const { KEEPERS } = loadKeepsakes();
  assert.deepEqual(Object.keys(KEEPERS).sort(), [
    'east-pass', 'guide-plaque', 'journey-receipt', 'observation-card', 'repair-plaque', 'west-pass'
  ]);
  for (const [id, item] of Object.entries(KEEPERS)) {
    assert.ok(item.pronunciation, `${id} missing pronunciation`);
    assert.equal(item.pronunciation.trim().split(/\s+/).length, hanCount(item.zh), `${id} syllable count`);
  }
});

test('all earned keepsakes can share the inn room without inventing a new save key', () => {
  const progress = {
    seenStories: ['gate-after-route', 'gate-after-convoy', 'workshop-finale', 'academic-tower-turn-result', 'chapter2-border-departure-result'],
    completedMilestones: ['chapter2-complete'],
    stageOutcomes: { 'gate-stage-3': { viaIds: ['east-post'] } }
  };
  const runtime = read('src/inn-keepsakes-runtime.js');
  const css = read('src/inn-keepsakes.css');
  const scenesCss = read('src/inn-scenes.css');
  const html = read('index.html');
  const items = loadKeepsakes(progress).keepsakes(progress);

  assert.deepEqual(Array.from(items, item => item.id), ['east-pass', 'guide-plaque', 'repair-plaque', 'observation-card', 'journey-receipt']);
  assert.doesNotMatch(runtime, /localStorage|setItem|removeItem/);
  assert.match(runtime, /seenStories/);
  assert.match(runtime, /completedMilestones/);
  assert.match(runtime, /stageOutcomes/);
  assert.match(runtime, /GUIDE_STORY_ID = 'gate-after-convoy'/);
  assert.match(runtime, /ACADEMIC_OBSERVATION_STORY_ID = 'academic-tower-turn-result'/);
  assert.match(runtime, /CHAPTER2_COMPLETE_MILESTONE = 'chapter2-complete'/);
  assert.match(runtime, /CHAPTER2_DEPARTURE_STORY_ID = 'chapter2-border-departure-result'/);
  assert.doesNotMatch(runtime, /소년이 여행 중 실제로 받아 방에 남겨 둔 물건/);
  assert.match(css, /\.innDeskKeepsakes\{position:absolute;inset:0/);
  assert.match(css, /\.innDeskKeepsake\.guide-plaque/);
  assert.match(css, /\.innDeskKeepsake\.repair-plaque/);
  assert.match(css, /\.innDeskKeepsake\.observation-card/);
  assert.match(css, /\.innDeskKeepsake\.journey-receipt/);
  assert.match(scenesCss, /#innRoomView \.innDeskKeepsake\.journey-receipt/);
  assert.match(html, /inn-keepsakes\.css\?v=/);
  assert.match(html, /inn-keepsakes-runtime\.js\?v=/);
});

test('travel passes live on the clothes chest, plaques on the wall, and paper keepsakes on the desk', () => {
  const css = read('src/inn-keepsakes.css');
  const runtime = read('src/inn-keepsakes-runtime.js');
  assert.match(css, /\.innDeskKeepsake\.west-pass\{left:16\.5%;top:49\.2%/);
  assert.match(css, /\.innDeskKeepsake\.east-pass\{left:21%;top:50%/);
  assert.match(css, /\.innDeskKeepsake\.pass-single\{left:18\.7%;top:49\.6%/);
  assert.match(css, /\.innDeskKeepsake\.guide-plaque\{left:43%;top:23\.5%/);
  assert.match(css, /\.innDeskKeepsake\.repair-plaque\{left:56\.5%;top:24\.8%/);
  assert.match(css, /\.innDeskKeepsake\.observation-card\{left:79%;top:30\.5%/);
  assert.match(runtime, /const passCount = items\.filter\(isPass\)\.length/);
  assert.match(runtime, /passCount === 1/);
  assert.match(runtime, /방 안 여행의 흔적/);
});

test('inn keepsakes render when the room view is first created as well as when it becomes visible', () => {
  const runtime = read('src/inn-keepsakes-runtime.js');
  assert.match(runtime, /function mutationOpensOrCreatesRoom/);
  assert.match(runtime, /'childList'/);
  assert.match(runtime, /addedNodes/);
  assert.match(runtime, /node\?\.id === 'innRoomView'/);
  assert.match(runtime, /childList: true/);
  assert.match(runtime, /attributeFilter: \['hidden'\]/);
});
