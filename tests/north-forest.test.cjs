const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));
const load = (context, file) => vm.runInContext(read(file), context, { filename: file });

function contentContext() {
  const context = vm.createContext({ console });
  [
    'src/content.js', 'src/workshop-content.js', 'src/workshop-late-content.js',
    'src/g7-content.js', 'src/market-content.js', 'src/market-late-content.js',
    'src/journey-content.js', 'src/g7-journey-content.js', 'src/workshop-journey-content.js',
    'src/workshop-late-journey-content.js', 'src/market-journey-content.js',
    'src/market-late-journey-content.js', 'src/continuous-region-flow.js',
    'src/chapter1-finale-content.js', 'src/first-free-quest-content.js',
    'src/north-forest-content.js', 'src/journey-progress.js'
  ].forEach(file => load(context, file));
  return context;
}

function snapshot() {
  const context = contentContext();
  return vm.runInContext(`(() => ({
    stages: STAGES.filter(stage => stage.id.startsWith('north-forest-stage-')),
    quests: JourneyContent.JOURNEY.find(chapter => chapter.id === 'waterway-side-quests')
      .sections.find(section => section.id === 'north-forest').quests,
    stories: Object.fromEntries(Object.entries(JourneyContent.STORIES).filter(([id]) => id.startsWith('north-forest-'))),
    words: Object.keys(WORDS), ids: NorthForestContent.IDS
  }))()`, context);
}

function mechanics() {
  const context = vm.createContext({ console });
  load(context, 'src/north-forest-runtime.js');
  return context.NorthForestMechanics;
}

test('F2-F8 append after F1 and use the exact twenty-one target words', () => {
  const value = plain(snapshot());
  assert.deepEqual(value.stages.map(stage => stage.id), [2, 3, 4, 5, 6, 7, 8].map(n => `north-forest-stage-${n}`));
  assert.deepEqual(value.stages.map(stage => stage.words), [
    ['標記', '方向', '確認'], ['正確', '指示'], ['特徵', '相似', '不同', '分辨'],
    ['材料', '適合', '生長'], ['遺失', '尋找', '痕跡'], ['發現', '附近', '留下'],
    ['情況', '安全', '危險']
  ]);
  const expected = value.stages.flatMap(stage => stage.words);
  assert.equal(new Set(expected).size, 21);
  expected.forEach(word => assert.ok(value.words.includes(word), word));
  for (const review of ['深綠色', '淺綠色', '藍色', '長', '短', '圓', '尖', '粗', '細', '乾', '濕', '寬', '窄']) {
    assert.ok(!expected.includes(review), `${review} must remain review-layer vocabulary`);
  }
});

test('F2 hides the obscured direction, tracks all three confirmations, and completes only after all three', () => {
  const stage = plain(snapshot().stages[0]), M = mechanics();
  const reveal = stage.contextActions.find(action => action.target === 'C' && action.label.includes('잎'));
  const confirm = stage.contextActions.find(action => action.target === 'C' && action.label.includes('方向'));
  assert.deepEqual(reveal.sets, ['markerCRevealed']);
  assert.equal(confirm.requires, 'markerCRevealed');
  assert.equal(M.flagsMet({}, confirm.requires), false);
  assert.equal(M.flagsMet({ markerCRevealed: true }, confirm.requires), true);
  assert.equal(M.completionFor(stage, { markerAConfirmed: true, markerBConfirmed: true }), false);
  assert.equal(M.completionFor(stage, { markerAConfirmed: true, markerBConfirmed: true, markerCConfirmed: true }), true);
  assert.equal(stage.northForest.observables.find(item => item.id === 'marker-c').direction, '左');
  assert.ok(!stage.contextActions.some(action => /오답|틀린|wrong/.test(action.message || '')), 'F2 must not grade the rotated marker');
});

test('F3 has no normal-answer sign, allows rotation immediately, and validates against the market road', () => {
  const stage = plain(snapshot().stages[1]), M = mechanics(), discrete = stage.northForest.discrete;
  let direction = discrete.states[0];
  const cycle = [];
  for (let i = 0; i < 4; i++) { cycle.push(direction); direction = M.nextDiscreteState(discrete.states, direction); }
  assert.deepEqual(cycle, ['上', '右', '下', '左']);
  assert.equal(direction, '上');
  assert.equal(M.completionFor(stage, { markerDirection: '左' }), false);
  assert.equal(M.completionFor(stage, { markerDirection: '下' }), true);
  assert.equal(M.completionFor(stage, { markerDirection: '下', actualRouteObserved: false }), true,
    'F3 completion must depend on the board direction, not an orphan observation flag');
  assert.equal(discrete.referenceFlag, undefined);
  assert.equal(stage.contextActions.find(action => action.target === 'R').requires, undefined);
  assert.ok(!stage.northForest.observables.some(item => item.id === 'reference-a'));
  assert.ok(!stage.contextActions.some(action => action.target === 'A'));
  assert.doesNotMatch(JSON.stringify(stage), /actualRouteObserved/);
  assert.ok(stage.northForest.terrain[0].positions.every((position, index, positions) => index === 0 || position[1] === positions[index - 1][1]));
});

test('F4 contrasts 相似 with 不同 and completes only after the confirmed plant is collected', () => {
  const stage = plain(snapshot().stages[2]), M = mechanics(), cfg = stage.northForest;
  assert.deepEqual(cfg.referenceCard, { labelZh: '樣本', labelKo: '견본', variant: 'plant-long-pointed-dark' });
  const differences = Object.fromEntries(cfg.observables.map(item => [item.char,
    M.attributeDifferences(cfg.reference, item.attributes, cfg.attributeKeys)]));
  assert.deepEqual(plain(differences), { A: [], B: ['tip'], C: ['color'], D: ['length'] });
  for (const item of cfg.observables.slice(1)) assert.equal(M.attributesMatch(cfg.reference, item.attributes, cfg.attributeKeys), false);
  assert.equal(M.completionFor(stage, { selectedPatch: 'plant-b', comparedPatchIds: ['plant-a', 'plant-b'] }), false);
  assert.equal(M.completionFor(stage, { selectedPatch: 'plant-a', comparedPatchIds: ['plant-a'] }), false);
  assert.ok(stage.words.includes('不同'));
  assert.ok(stage.contextActions.some(action => action.operation === 'collect-attribute' && action.target === 'A'));
  assert.equal(M.completionFor(stage, { selectedPatch: 'plant-a', comparedPatchIds: ['plant-a', 'plant-b'] }), false);
  assert.equal(M.completionFor(stage, { selectedPatch: 'plant-a', collectedPatch: 'plant-a', comparedPatchIds: ['plant-a', 'plant-b'] }), true);
  assert.equal(cfg.minimumComparisons, 2);
});

test('F5 has two suitable materials, rejects every mismatch, supports return, and needs the exit', () => {
  const stage = plain(snapshot().stages[3]), M = mechanics(), cfg = stage.northForest;
  assert.deepEqual(plain(cfg.terrain[0]), {
    className: 'forest-stream', positions: [[2,1],[2,4],[4,2]], labelZh: '水邊', labelKo: '물가',
    enterMessage: '水邊。 얕은 물과 젖은 흙이 이어지는 물가야.'
  });
  assert.deepEqual(cfg.workOrder.values, ['長', '細', '生長在水邊', '兩根']);
  assert.equal(cfg.workOrder.labelKo, undefined);
  assert.equal(cfg.referenceCard, undefined, 'F5 must not show a target picture');
  const suitability = Object.fromEntries(cfg.observables.map(item => [item.char, M.materialSuitable(item.attributes, cfg.requirements)]));
  assert.deepEqual(plain(suitability), { A: true, B: false, C: true, D: false });
  assert.ok(stage.contextActions.some(action => action.operation === 'return-material' && action.target === 'B'));
  assert.equal(M.completionFor(stage, { carriedMaterials: ['material-a', 'material-b'] }, true), false);
  assert.equal(M.completionFor(stage, { carriedMaterials: ['material-a', 'material-c'] }, false), false);
  assert.equal(M.completionFor(stage, { carriedMaterials: ['material-a', 'material-c'] }, true), true);
});

test('F6 clue graph gates traces and only the blue thread plus follow-up trace unlock the clearing', () => {
  const stage = plain(snapshot().stages[4]), M = mechanics(), byId = Object.fromEntries(stage.northForest.observables.map(item => [item.id, item]));
  assert.equal(M.observableVisible(byId['animal-trace'], {}), false);
  assert.equal(M.observableVisible(byId['animal-trace'], { lastSeenConfirmed: true }), true);
  assert.equal(M.observableVisible(byId['drag-trace'], { lastSeenConfirmed: true }), false);
  assert.equal(M.observableVisible(byId['drag-trace'], { blueThreadConfirmed: true }), true);
  assert.equal(byId['last-seen'].variant, 'last-seen-marker');
  assert.notEqual(byId['last-seen'].variant, byId['blue-thread'].variant);
  assert.equal(byId['blue-thread'].pendingHintUntil, 'alternativeTraceChecked');
  assert.match(byId['blue-thread'].pendingHint, /다른 흔적과 먼저 비교|先比較周圍/);
  const blueThreadAction = stage.contextActions.find(action => action.target === 'T');
  assert.deepEqual(blueThreadAction.requires, ['lastSeenConfirmed', 'alternativeTraceChecked']);
  assert.equal(M.flagsMet({ lastSeenConfirmed: true }, blueThreadAction.requires), false);
  assert.equal(M.flagsMet({ lastSeenConfirmed: true, alternativeTraceChecked: true }, blueThreadAction.requires), true);
  assert.equal(M.completionFor(stage, { relatedTraceConfirmed: true, reachedClearing: true }), false);
  assert.equal(M.completionFor(stage, { lastSeenConfirmed: true, blueThreadConfirmed: false, relatedTraceConfirmed: false, reachedClearing: true }), false);
  assert.equal(M.completionFor(stage, { lastSeenConfirmed: true, blueThreadConfirmed: true, relatedTraceConfirmed: true, reachedClearing: true }), false);
  assert.equal(M.completionFor(stage, { lastSeenConfirmed: true, alternativeTraceChecked: true, blueThreadConfirmed: true, relatedTraceConfirmed: true, reachedClearing: true }), true);
  const animal = stage.contextActions.find(action => action.target === 'W').message;
  const wheel = stage.contextActions.find(action => action.target === 'V').message;
  assert.match(animal, /沒有關係|관계없/);
  assert.match(wheel, /이것만으로는|不能確認/);
  assert.match(stage.contextActions.find(action => action.target === 'L').message, /발자국.*바퀴 자국.*파란 실/);
  assert.match(stage.goal, /下一片空地/);
  assert.match(stage.rule, /꾸러미 발견이 아니야/);
  assert.equal(stage.completionTitle, '✓ 추적 지점 도달');
  assert.match(stage.northForest.clearingMessage, /包裹還沒找到|꾸러미는 아직/);
  const interaction = vm.createContext({ console });
  load(interaction, 'src/interaction-runtime.js');
  assert.equal(interaction.ContextActionLogic.isDirectInformationTarget(stage, [2, 3], { hero: [2, 4], blueThreadConfirmed: false }), true);
  assert.equal(interaction.ContextActionLogic.isDirectInformationTarget(stage, [2, 3], { hero: [2, 4], blueThreadConfirmed: true }), false);
});

test('F7 uses real distance and preserves confirm, discover, collect, exit order', () => {
  const stage = plain(snapshot().stages[5]), M = mechanics();
  const position = char => {
    for (let r = 0; r < stage.grid.length; r++) {
      const c = stage.grid[r].indexOf(char); if (c >= 0) return [r, c];
    }
    return null;
  };
  const center = position('L');
  assert.equal(M.nearby(center, position('A'), stage.northForest.radius), false);
  assert.equal(M.nearby(center, position('B'), stage.northForest.radius), true);
  assert.equal(M.nearby(center, position('C'), stage.northForest.radius), true);
  const sharedApproach = [];
  for (let r = 0; r < stage.grid.length; r++) for (let c = 0; c < stage.grid[r].length; c++) {
    if (stage.grid[r][c] !== '#' && M.nearby([r, c], position('L'), 1) && M.nearby([r, c], position('C'), 1)) sharedApproach.push([r, c]);
  }
  assert.deepEqual(sharedApproach, [], 'F7 must require movement between the last trace and bush');
  assert.equal(stage.grid.slice(1, -1).every(row => !row.slice(1, -1).includes('#')), true, 'F7 clearing must not use an artificial internal wall');
  assert.equal(M.manhattan(center, position('C')), 3);
  assert.deepEqual(stage.northForest.terrain[0].positions[0], position('D'), 'F7 stream terrain must move with the stream object');
  const bushActions = stage.contextActions.filter(action => action.target === 'C');
  assert.equal(bushActions[0].requires, 'finalTraceConfirmed');
  assert.equal(bushActions[0].label, '덤불 살펴보기');
  assert.doesNotMatch(bushActions[0].label, /파란 실/);
  assert.equal(stage.northForest.observables.find(item => item.id === 'low-bush').pendingHintUntil, 'finalTraceConfirmed');
  assert.ok(stage.contextActions.filter(action => ['B', 'D'].includes(action.target))
    .every(action => !action.sets?.includes('nearbyCompared')),
    'F7 optional comparisons must not create a persistent completion flag');
  assert.doesNotMatch(JSON.stringify(stage), /nearbyCompared/);
  assert.equal(bushActions[1].requires, 'bundleThreadFound');
  assert.equal(bushActions[2].requires, 'bundleDiscovered');
  assert.equal(M.completionFor(stage, { bundleDiscovered: true, bundleCollected: false }, true), false);
  assert.equal(M.completionFor(stage, { finalTraceConfirmed: true, bundleThreadFound: true, bundleDiscovered: true, bundleCollected: true }, false), false);
  assert.equal(M.completionFor(stage, { finalTraceConfirmed: true, bundleThreadFound: true, bundleDiscovered: true, bundleCollected: true }, true), true);
  assert.match(stage.goal, /採集人等候/);
  assert.equal(stage.northForest.exitLabelKo, '채집인이 기다리는 숲길 입구');
});

test('F8 accepts west and east formations, blocks the cart in the middle, and allows retreat', () => {
  const stage = plain(snapshot().stages[6]), M = mechanics();
  const followerContext = vm.createContext({ console });
  load(followerContext, 'src/follower-runtime.js');
  const F = followerContext.FollowerMechanic;
  const simulate = path => {
    let hero = [6, 3], follower = [6, 2];
    for (const next of path) {
      const step = F.followerStep({ grid: stage.grid, follower, leaderFrom: hero, blockedChars: stage.follower.blockedChars });
      hero = next; follower = plain(step.pos);
    }
    return { hero, follower };
  };
  const west = simulate([[5,3],[5,2],[5,1],[4,1],[3,1],[2,1],[1,1],[1,2],[1,3],[0,3]]);
  const east = simulate([[5,3],[5,4],[5,5],[4,5],[3,5],[2,5],[1,5],[1,4],[1,3],[0,3]]);
  assert.equal(F.formationAtGoal({ grid: stage.grid, leader: west.hero, follower: west.follower, leaderGoalChar: 'E', followerGoal: [1,3] }), true);
  assert.equal(F.formationAtGoal({ grid: stage.grid, leader: east.hero, follower: east.follower, leaderGoalChar: 'E', followerGoal: [1,3] }), true);
  const middle = simulate([[5,3],[4,3],[3,3],[2,3]]);
  assert.deepEqual(middle.hero, [2,3]);
  assert.deepEqual(middle.follower, [4,3]);
  const retreat = M.retreatFollower({ grid: stage.grid, leader: [3,3], follower: middle.follower, blockedChars: stage.follower.blockedChars });
  assert.deepEqual(plain(retreat), { leader: [4,3], follower: [5,3], moved: true });
  assert.equal(M.routeSafety({ wet: true, narrow: true }), '危險');
  assert.equal(M.routeSafety({ wet: false, narrow: false, obstacle: false }), '安全');
  assert.deepEqual(stage.northForest.observables.map(item => item.attributes), [
    { surface: '乾', breadth: '寬', obstacle: '粗樹枝' },
    { surface: '濕', breadth: '窄', obstacle: '無' },
    { surface: '乾', breadth: '寬', obstacle: '無' }
  ]);
  const [westTerrain, middleTerrain, eastTerrain] = stage.northForest.terrain;
  assert.deepEqual(plain(M.terrainConnectionDirections(westTerrain, [3,1])), ['n', 's']);
  assert.deepEqual(plain(M.terrainConnectionDirections(westTerrain, [1,1])), ['e', 's']);
  assert.deepEqual(plain(M.terrainConnectionDirections(westTerrain, [1,3])), ['w']);
  assert.deepEqual(plain(M.terrainConnectionDirections(middleTerrain, [3,3])), ['n', 's']);
  assert.deepEqual(plain(M.terrainConnectionDirections(eastTerrain, [1,5])), ['s', 'w']);
  assert.equal(stage.finalObstacle.kind, 'branch');
  assert.equal(stage.route, undefined, 'F8 must not persist a superior route outcome');
  assert.deepEqual(stage.follower.guidedRoutes.westToObstacle, [[5,1],[4,1]]);
  assert.deepEqual(stage.follower.guidedRoutes.westToMarket.at(-1), [0,3]);
  assert.deepEqual(stage.follower.guidedRoutes.eastToMarket.at(-1), [0,3]);
  assert.equal(stage.contextActions.find(action => action.routeId === 'eastToMarket').action, 'follower-guide-route');
  assert.equal(stage.contextActions.find(action => action.routeId === 'westToObstacle').unless, 'westRouteEntered');
  assert.equal(stage.contextActions.find(action => action.routeId === 'westToMarket').requires.at(-1), 'g7ObstacleCleared');
  assert.equal(M.completionFor(stage, { westSituationConfirmed: true, middleSituationConfirmed: true, eastSituationConfirmed: false }), false);
  assert.equal(M.completionFor(stage, { westSituationConfirmed: true, middleSituationConfirmed: true, eastSituationConfirmed: true }), true);
});

test('four sibling quests preserve place-request-event hierarchy and F2/F4 open in parallel', () => {
  const context = contentContext();
  const result = vm.runInContext(`(() => {
    const forest = JourneyContent.JOURNEY.find(chapter => chapter.id === 'waterway-side-quests').sections.find(section => section.id === 'north-forest');
    const p = JourneyProgress.normalize({ seenStories: ['quest-board-installed'] });
    return {
      ids: forest.quests.map(quest => quest.id),
      available: JourneyProgress.allNodes().filter(node => node.entryRegionId === 'quest-board' && JourneyProgress.isAvailable(node, p) && !JourneyProgress.isComplete(node, p)).map(node => node.nodeId),
      questIds: JourneyProgress.allNodes().filter(node => node.id.startsWith('north-forest-')).map(node => node.questId),
      roadMilestone: JourneyProgress.getNode('story:north-forest-epilogue').milestone
    };
  })()`, context);
  assert.deepEqual(plain(result.ids), ['north-forest-mushrooms', 'north-forest-signs', 'north-forest-materials', 'north-forest-bundle', 'north-forest-road']);
  assert.deepEqual(plain(result.available), ['story:north-forest-signs-request', 'story:north-forest-material-request']);
  assert.ok(result.questIds.every(Boolean));
  assert.equal(result.roadMilestone, 'north-forest-familiar');
  const introNodes = plain(snapshot().quests.slice(1).map(quest => quest.sequence[0]));
  assert.ok(introNodes.every(node => node.type === 'story' && node.entryRegionId === 'quest-board'));
  assert.ok(introNodes.every(node => node.returnToWorldAfter === undefined));
  assert.match(read('src/flow-runtime.js'), /activeQuestIds\.size > 1\) return openQuestPicker/);
});

test('story keeps the northern forest local and ends with the chapter-opening cart reversal', () => {
  const value = plain(snapshot()), text = JSON.stringify(value.stories);
  assert.doesNotMatch(text, /끝마을|邊境村|유명|出名/);
  assert.match(text, /採集人/);
  assert.match(text, /市集/);
  assert.match(text, /工坊谷/);
  const ending = value.stories['north-forest-road-arrival'].beats.map(beat => `${beat.zh} ${beat.ko}`).join(' ');
  assert.match(ending, /帶著車進市集|수레를 데리고 장터/);
  assert.match(ending, /跟著我的車|내 수레를 따라/);
  const epilogue = value.stories['north-forest-epilogue'].beats.map(beat => beat.ko).join(' ');
  assert.match(epilogue, /낯설지|알 것 같/);
  assert.doesNotMatch(epilogue, /해금|새 지역/);
  assert.match(read('src/story-runtime.js'), /collector: \['採集人', '채집인'\]/);
  assert.match(read('src/story-runtime.js'), /character-collector\.svg/);
});

test('the innkeeper states the marker request and clearly sends the boy to the collector', () => {
  const story = plain(snapshot().stories['north-forest-signs-request']);
  const innkeeper = story.beats.filter(beat => beat.speaker === 'innkeeper').map(beat => `${beat.zh} ${beat.ko}`).join(' ');
  const exchange = story.beats.map(beat => `${beat.zh} ${beat.ko}`).join(' ');
  assert.match(innkeeper, /三個標記.*方向/);
  assert.match(innkeeper, /표식 세 개.*방향/);
  assert.match(innkeeper, /客棧窗邊/);
  assert.match(innkeeper, /여관 창가/);
  assert.match(exchange, /少年走到客棧窗邊/);
  assert.match(exchange, /소년은 여관 창가로 가서/);
  assert.match(exchange, /到了森林以後.*確認什麼/);
  assert.match(exchange, /숲에 가면 무엇을 확인/);
});

test('northern forest art is local, lightweight, vector-only, and wired at mobile tile scale', () => {
  const directory = path.join(root, 'icons/tactical/north-forest');
  const files = fs.readdirSync(directory).filter(file => file.endsWith('.svg'));
  assert.equal(files.length, 21);
  for (const file of files) {
    const source = fs.readFileSync(path.join(directory, file), 'utf8');
    assert.ok(Buffer.byteLength(source) < 4096, file);
    assert.match(source, /viewBox="0 0 32 32"/, file);
    assert.doesNotMatch(source, /<script|<filter|<text|url\(/i, file);
  }
  const css = read('src/north-forest.css');
  for (const name of ['marker-pointer', 'plant-long-pointed-dark', 'plant-long-round-dark', 'plant-long-pointed-light', 'plant-short-pointed-dark', 'vine-long-thin', 'vine-long-thick', 'vine-short-thin', 'last-seen-marker', 'trace-blue-thread', 'trace-animal', 'trace-wheel', 'trace-drag', 'bush-blue-thread', 'bundle', 'branch-obstacle']) {
    assert.match(css, new RegExp(`${name}\\.svg`), name);
  }
  assert.match(css, /--cell:min\(46px/);
  assert.match(css, /forest-path-wet/);
  assert.match(css, /forest-path-narrow/);
  assert.match(css, /\.forest-bush-thread-mark\{/);
  assert.match(read('icons/tactical/north-forest/trace-drag.svg'), /#557da2/);
  assert.match(css, /\.northForest-route-cart \.forest-path-n\{--forest-path-n:calc\(50% \+ 1px\)\}/);
  assert.match(css, /\.northForest-route-cart \.forest-path-e\{--forest-path-e:calc\(50% \+ 1px\)\}/);
  assert.match(css, /\.northForest-route-cart \.forest-path-s\{--forest-path-s:calc\(50% \+ 1px\)\}/);
  assert.match(css, /\.northForest-route-cart \.forest-path-w\{--forest-path-w:calc\(50% \+ 1px\)\}/);
  assert.match(css, /\.northForest-route-cart \.forest-path-wide\{--forest-path-width:32px\}/);
  assert.match(css, /\.northForest-route-cart \.forest-path-narrow\{--forest-path-width:18px\}/);
  assert.match(css, /radial-gradient\(circle at 24% 31%/);
  assert.match(css, /radial-gradient\(ellipse at 52% 54%/);
  assert.doesNotMatch(css, /forest-path-dry:before\{[^}]*dashed/);
  assert.match(css, /\.northForestReference\{/);
  assert.match(css, /\.northForest-materials \.forest-stream:after\{content:"水邊"/);
  assert.match(css, /\.northForestStage \.cell\.checkpoint::before\{display:none\}/);
  assert.match(css, /\.northForest-route-cart \.follower-cart-mark\{background-color:/);
  assert.doesNotMatch(css, /\.northForest-route-cart \.follower-cart-mark\{background:/);
  assert.match(css, /\.northForest-route-cart \.follower-narrow-mark\{display:none\}/);
  assert.match(read('src/styles.css'), /min-width:44px;min-height:44px/);
  const runtime = read('src/north-forest-runtime.js');
  assert.match(runtime, /function syncReferenceCard\(cfg\)/);
  assert.match(runtime, /newTerrain\?\.enterMessage/);
  assert.match(runtime, /terrain\?\.labelKo/);
  assert.match(runtime, /terrainConnectionDirections\(terrain, pos\)/);
  assert.match(runtime, /state\.bundleThreadFound/);
  assert.match(runtime, /item\.pendingHint/);
});

test('northern forest place exposes unified single-sheet quest choices, 1-tap practice when idle, and derived board alerts', () => {
  const runtime = read('src/north-forest-world-runtime.js');
  assert.match(runtime, /const hasNewBoardQuest =/);
  assert.match(runtime, /data-forest-quest-id/);
  assert.match(runtime, /function onForestMarkerClick\(\)/);
  assert.match(runtime, /if \(!active\.length\) \{\s*globalThis\.GameFlow\?\.showRegionPractice\?\.\('north-forest'\)/);
  assert.match(runtime, /id="northForestPractice"/);
  assert.match(runtime, /showRegionPractice\?\.\('north-forest'\)/);
  assert.doesNotMatch(runtime, /northForestGo|northForestReplay|first-free-quest-forest/);
  assert.match(read('src/world-inn-runtime.js'), /hasNewBoardQuest\?\.\(value\)/);
  assert.match(read('src/world-inn.css'), /\.worldInnMarker\.has-new-quest \.worldInnQuestBadge\{display:grid\}/);
});

test('index loads northern forest content, mechanics, world integration, and art in dependency order', () => {
  const html = read('index.html');
  const content = html.indexOf('./src/north-forest-content.js');
  const progress = html.indexOf('./src/journey-progress.js');
  const follower = html.indexOf('./src/follower-runtime.js');
  const obstacle = html.indexOf('./src/g7-runtime.js');
  const runtime = html.indexOf('./src/north-forest-runtime.js');
  const flow = html.indexOf('./src/flow-runtime.js');
  const world = html.indexOf('./src/north-forest-world-runtime.js');
  const firstWorld = html.indexOf('./src/first-free-quest-world-runtime.js');
  assert.ok(content > 0 && content < progress);
  assert.ok(follower < obstacle && obstacle < runtime && runtime < flow);
  assert.ok(flow < world && world < firstWorld);
  assert.match(html, /north-forest\.css\?v=\d{8}-[^"<]+/);
  assert.match(html, /north-forest-content\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /north-forest-runtime\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /north-forest-world-runtime\.js\?v=\d{8}-[^"<]+/);
});
