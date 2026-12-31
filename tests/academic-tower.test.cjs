const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const load = (context, file) => vm.runInContext(read(file), context, { filename: file });
const plain = value => JSON.parse(JSON.stringify(value));

function contentContext() {
  const context = vm.createContext({ console });
  [
    'src/content.js', 'src/workshop-content.js', 'src/workshop-late-content.js',
    'src/g7-content.js', 'src/market-content.js', 'src/market-late-content.js',
    'src/journey-content.js', 'src/g7-journey-content.js', 'src/workshop-journey-content.js',
    'src/workshop-late-journey-content.js', 'src/market-journey-content.js',
    'src/market-late-journey-content.js', 'src/continuous-region-flow.js',
    'src/chapter1-finale-content.js', 'src/first-free-quest-content.js',
    'src/north-forest-content.js', 'src/academic-tower-content.js',
    'src/academic-tower-journey-content.js', 'src/journey-progress.js'
  ].forEach(file => load(context, file));
  return context;
}

function mechanics() {
  const context = vm.createContext({ console });
  load(context, 'src/flow-signs.js');
  load(context, 'src/academic-tower-v03-runtime.js');
  load(context, 'src/academic-tower-runtime.js');
  return context.AcademicTowerMechanic;
}

test('room 2-2 displays its target words and 高負荷 uses fourth tone', () => {
  const context = contentContext();
  const room = context.AcademicTowerContent.bundle.rooms.find(room => room.number === '2-2');
  const stages = vm.runInContext('STAGES', context);
  assert.deepEqual(plain(room.expressions), ['既然', '不然']);
  assert.deepEqual(room.expressions, stages.find(stage => stage.id === room.id).words);
  const glosses = stages.flatMap(stage => stage.academicTower?.tasks || [])
    .flatMap(task => task.glosses || []).filter(gloss => gloss.word === '高負荷');
  assert.ok(glosses.length);
  for (const gloss of glosses) assert.equal(gloss.pron, 'ㄍㄠ ㄈㄨˋ ㄏㄜˋ');
});

test('reading-v03 distinguishes real examples from village records at every step', () => {
  const stages = vm.runInContext('STAGES', contentContext());
  const engine = require('../src/academic-tower-v03-runtime.js');
  for (const stage of stages.filter(stage => stage.academicTower?.kind === 'reading-v03')) {
    const config = stage.academicTower;
    config.tasks.forEach((task, index) => {
      const html = engine.renderWorkbench(stage, config, { ...engine.createState(config), index });
      const expectedSource = task.kind === 'contrast-lab' ? 'real' : 'village';
      const label = expectedSource === 'real' ? '현실 예문' : '물길마을 기록';
      assert.ok(html.includes(`class="v03SourceLabel">${label}</span>`), task.id);
      if (expectedSource === 'real') {
        for (const variant of task.variants) {
          assert.doesNotMatch(variant.sentence, /三溪鎮|工坊|水車|水道/, task.id);
        }
      }
    });
  }
});

test('reading-v03 explicit source overrides the task kind default', () => {
  const stages = vm.runInContext('STAGES', contentContext());
  const stage = stages.find(stage => stage.academicTower?.kind === 'reading-v03');
  const config = stage.academicTower;
  const engine = require('../src/academic-tower-v03-runtime.js');
  for (const [kind, source, label] of [
    ['contrast-lab', 'village', '물길마을 기록'],
    ['reading', 'real', '현실 예문']
  ]) {
    const index = config.tasks.findIndex(task => task.kind === kind);
    config.tasks[index].source = source;
    const html = engine.renderWorkbench(stage, config, { ...engine.createState(config), index });
    assert.ok(html.includes(`class="v03SourceLabel">${label}</span>`));
  }
});

test('Academic Tower result story explicitly awards the observation card', () => {
  const source = read('src/academic-tower-journey-content.js');
  assert.match(source, /這張觀察卡你帶著/);
  assert.match(source, /실제로 본 것부터 적어서 가져와/);
  assert.match(source, /‘관찰’이라는 두 글자/);
});

test('03A is optional, unlocks after both branches and remains available after foundation', () => {
  const c = contentContext();
  const result = vm.runInContext(`(() => {
    const P = JourneyProgress, intro = P.getNode('story:academic-tower-ran-intro');
    const base = {completedStages:['academic-tower-turn-02-raner','academic-tower-turn-03-expectation']};
    return {before:P.isAvailable(intro,P.normalize({completedStages:base.completedStages.slice(0,1)})),
      early:P.isAvailable(intro,P.normalize(base)), late:P.isAvailable(intro,P.normalize({...base,completedMilestones:['academic-tower-turn-foundation']})),
      requires:P.getNode('story:academic-tower-turn-result').requires,
      sideMilestone:P.getNode('story:academic-tower-ran-result').milestone};
  })()`, c);
  assert.equal(result.before, false); assert.equal(result.early, true); assert.equal(result.late, true);
  assert.deepEqual(plain(result.requires), ['stage:academic-tower-turn-05-synthesis']);
  assert.equal(result.sideMilestone, undefined);
});

test('Academic Tower appends rooms 01 through 05 and 5-floor additions without changing earlier stage order', () => {
  const context = contentContext();
  const result = vm.runInContext(`(() => ({
    lastStages: STAGES.slice(-12).map(stage => stage.id),
    rooms: AcademicTowerContent.bundle.rooms,
    floors: AcademicTowerContent.bundle.floors,
    words: [WORDS['卻'], WORDS['然而'], WORDS['果然'], WORDS['竟然'], WORDS['反而']]
  }))()`, context);
  assert.deepEqual(plain(result.lastStages), [
    'north-forest-stage-8', 'academic-tower-turn-01-que',
    'academic-tower-turn-02-raner', 'academic-tower-turn-03-expectation',
    'academic-tower-turn-04-faner', 'academic-tower-turn-05-synthesis', 'academic-tower-turn-03a-ran-family',
    'academic-tower-turn-03b-ran-village', 'academic-tower-turn-04a-er-family',
    'academic-tower-turn-03d-concession', 'academic-tower-turn-03c-epistemic',
    'academic-tower-turn-04b-er-progression'
  ]);
  assert.deepEqual(plain(result.rooms.map(room => room.implemented)), Array(11).fill(true));
  assert.equal(result.floors.length, 5);
  assert.deepEqual(plain(result.words.map(word => word.p)), ['ㄑㄩㄝˋ', 'ㄖㄢˊ ㄦˊ', 'ㄍㄨㄛˇ ㄖㄢˊ', 'ㄐㄧㄥˋ ㄖㄢˊ', 'ㄈㄢˇ ㄦˊ']);
  assert.deepEqual(plain(vm.runInContext(`['academic-tower-turn-01-que', 'academic-tower-turn-02-raner', 'academic-tower-turn-03-expectation', 'academic-tower-turn-04-faner', 'academic-tower-turn-05-synthesis'].map(id => STAGES.find(stage => stage.id === id)).map(stage => ({
    id: stage.id,
    kind: stage.academicTower.kind,
    schemaVersion: stage.academicTower.schemaVersion,
    words: stage.words,
    completionTitle: stage.completionTitle
  }))`, context)), [
    { id: 'academic-tower-turn-01-que', kind: 'reading-v03', schemaVersion: 1, words: ['卻'], completionTitle: '✓ 두 사실을 살려 메모를 고침' },
    { id: 'academic-tower-turn-02-raner', kind: 'reading-v03', schemaVersion: 1, words: ['然而'], completionTitle: '✓ 두 기록을 살려 보고를 고침' },
    { id: 'academic-tower-turn-03-expectation', kind: 'reading-v03', schemaVersion: 1, words: ['果然', '竟然'], completionTitle: '✓ 예상과 실제의 관계를 분류함' },
    { id: 'academic-tower-turn-04-faner', kind: 'reading-v03', schemaVersion: 1, words: ['反而'], completionTitle: '✓ 예상과 대체 결과를 연결함' },
    { id: 'academic-tower-turn-05-synthesis', kind: 'connector-cloze', schemaVersion: 2, words: ['卻', '然而', '果然', '竟然', '反而'], completionTitle: '✓ 기록과 전달할 판단을 정리함' }
  ]);
});

test('04 separates surprise, opposite replacement, and plain contrast across negative and positive outcomes', () => {
  const context = contentContext(), M = mechanics();
  const config = vm.runInContext("STAGES.find(stage => stage.id === 'academic-tower-turn-04-faner').academicTower", context);
  assert.equal(config.kind, 'reading-v03');
  assert.deepEqual(plain(config.terms), ['竟然', '反而', '卻']);
  assert.deepEqual(plain(config.tasks.map(t => t.kind)), [
    'contrast-lab', 'forward-clause', 'forward-clause', 'in-text-scope', 'reading'
  ]);
  assert.equal(config.tasks[1].answer, 'stopped', 'increasing water reverses expected speed into stopping');
  assert.equal(config.tasks[2].answer, 'normal', 'decreasing water reverses expected stopping into restoring normal');

  let state = M.createState(config);
  assert.equal(state.kind, 'reading-v03');
  assert.equal(state.index, 0);
  state = M.applyAction(config, state, { type: 'v03-explore', value: 'faner' }).state;
  assert.equal(state.variant, 1);
  state = M.applyAction(config, state, { type: 'v03-next' }).state;
  assert.equal(state.index, 1);

  const wrong1 = M.applyAction(config, state, { type: 'v03-answer', value: 'faster' });
  assert.equal(wrong1.correct, false);
  assert.equal(wrong1.state.attempted, true);
  assert.equal(wrong1.state.solved, false);
  state = M.applyAction(config, wrong1.state, { type: 'v03-answer', value: 'stopped' }).state;
  assert.equal(state.solved, true);
  state = M.applyAction(config, state, { type: 'v03-next' }).state;

  state = M.applyAction(config, state, { type: 'v03-answer', value: 'normal' }).state;
  state = M.applyAction(config, state, { type: 'v03-next' }).state;

  const wrongScope = M.applyAction(config, M.applyAction(config, state, { type: 'v03-select-clause', value: 'f-expect' }).state, { type: 'v03-check-clause' });
  assert.equal(wrongScope.correct, false);
  state = M.applyAction(config, wrongScope.state, { type: 'v03-select-clause', value: 'f-reverse' }).state;
  state = M.applyAction(config, state, { type: 'v03-check-clause' }).state;
  state = M.applyAction(config, state, { type: 'v03-next' }).state;

  assert.equal(M.isSolved(config, state), false);
  state = M.applyAction(config, state, { type: 'v03-answer', value: 'reverse-both' }).state;
  assert.equal(M.isSolved(config, state), true);

  // Legacy replacement-link saves safely fall back to fresh reading-v03 state.
  const old = { kind: 'replacement-link', schemaVersion: 2, caseIndex: 1, phase: 'place-results' };
  assert.equal(M.isValidState(config, old), false);
});

test('entry, story handoff, first-play save, and replay remain separate', () => {
  const context = contentContext();
  const result = vm.runInContext(`(() => {
    const P = JourneyProgress;
    const arrival = P.getNode('story:academic-tower-arrival');
    const intro = P.getNode('story:academic-tower-turn-intro');
    const room1 = P.getNode('stage:academic-tower-turn-01-que');
    const after1 = P.getNode('story:academic-tower-turn-after-que');
    const room2 = P.getNode('stage:academic-tower-turn-02-raner');
    const room3 = P.getNode('stage:academic-tower-turn-03-expectation');
    const before4 = P.getNode('story:academic-tower-turn-before-faner');
    const room4 = P.getNode('stage:academic-tower-turn-04-faner');
    const before5 = P.getNode('story:academic-tower-turn-before-synthesis');
    const room5 = P.getNode('stage:academic-tower-turn-05-synthesis');
    const resultStory = P.getNode('story:academic-tower-turn-result');
    const before = P.normalize({ seenStories: ['workshop-finale'] });
    const memory = new Map();
    const disk = { getItem: key => memory.get(key) || null, setItem: (key, value) => memory.set(key, value) };
    const store = P.createStore(disk);
    store.complete(arrival, 'first-play');
    store.complete(intro, 'first-play');
    store.complete(room1, 'first-play');
    store.complete(after1, 'first-play');
    const parallel = [P.isAvailable(room2, store.get()), P.isAvailable(room3, store.get())];
    store.complete(room2, 'first-play');
    const joinAfterOne = P.isAvailable(before4, store.get());
    store.complete(room3, 'first-play');
    const joinAfterBoth = P.isAvailable(before4, store.get());
    const room4BeforeStory = P.isAvailable(room4, store.get());
    store.complete(before4, 'first-play');
    const room4AfterStory = P.isAvailable(room4, store.get());
    store.complete(room4, 'first-play');
    const transitionAvailable = P.isAvailable(before5, store.get());
    const room5BeforeStory = P.isAvailable(room5, store.get());
    store.complete(before5, 'first-play');
    const room5AfterStory = P.isAvailable(room5, store.get());
    store.complete(room5, 'first-play');
    const resultAvailable = P.isAvailable(resultStory, store.get());
    const beforeResult = store.get();
    store.complete(resultStory, 'first-play');
    const first = store.get();
    store.complete(room5, 'replay');
    return {
      arrivalAvailable: P.isAvailable(arrival, before),
      arrivalWithoutFinale: P.isAvailable(arrival, P.normalize({})),
      hiddenBeforeArrival: !P.nodes(before).some(node => node.nodeId === arrival.nodeId),
      milestone: arrival.milestone,
      handoff: [after1, room2, room3, before4, room4, before5, room5, resultStory].map(node => node.returnToRegionHubAfter),
      parallel,
      gates: { joinAfterOne, joinAfterBoth, room4BeforeStory, room4AfterStory,
        transitionAvailable, room5BeforeStory, room5AfterStory, resultAvailable },
      milestoneBeforeResult: beforeResult.completedMilestones.includes('academic-tower-turn-foundation'),
      resultMilestone: resultStory.milestone,
      afterReplay: store.get(), first
    };
  })()`, context);
  assert.equal(result.arrivalAvailable, true);
  assert.equal(result.arrivalWithoutFinale, false);
  assert.equal(result.hiddenBeforeArrival, true, 'the tower timeline appears only after the world entry story');
  assert.equal(result.milestone, 'academic-tower-entered');
  assert.deepEqual(plain(result.handoff), Array(8).fill('academic-tower'));
  assert.deepEqual(plain(result.parallel), [true, true], '02 and 03 must stay parallel after room 01');
  assert.deepEqual(plain(result.gates), {
    joinAfterOne: false, joinAfterBoth: true, room4BeforeStory: false, room4AfterStory: true,
    transitionAvailable: true, room5BeforeStory: false, room5AfterStory: true, resultAvailable: true
  });
  assert.equal(result.milestoneBeforeResult, false, 'finishing room 05 must not award the story milestone early');
  assert.equal(result.resultMilestone, 'academic-tower-turn-foundation');
  assert.deepEqual(plain(result.afterReplay), plain(result.first));
  assert.ok(result.first.completedStages.includes('academic-tower-turn-02-raner'));
  assert.ok(result.first.completedStages.includes('academic-tower-turn-03-expectation'));
  assert.ok(vm.runInContext("JourneyProgress.nodes(JourneyProgress.normalize({seenStories:['academic-tower-arrival']})).some(node => node.nodeId === 'story:academic-tower-arrival')", context));
  assert.ok(result.first.completedMilestones.includes('academic-tower-turn-foundation'));
  assert.ok(!result.first.completedMilestones.some(id => /academic-tower.*complete/.test(id)));
});

test('Academic Tower 5-floor hub preserves perforated header, merlons, floor tabs, and unlock invariants', () => {
  const css = read('src/academic-tower.css');
  const hub = read('src/academic-tower-hub-runtime.js');
  const content = read('src/academic-tower-content.js');
  const html = read('index.html');
  assert.match(css, /Academic Tower hub: perforated floor beams/);
  assert.doesNotMatch(css, /perforated vertical research stack/);
  assert.match(css, /\.academicTowerShell \.academicHubGroup h3\{/);
  assert.match(css, /background-color:var\(--tower-wall\)/);
  assert.match(css, /background-size:22px 22px/);
  assert.match(css, /Tower crown: five merlons/);
  assert.match(css, /clip-path:polygon\(/);
  assert.match(css, /0 0,[\s\S]*13% 0,13% 12px/);
  assert.match(css, /87% 12px,87% 0,[\s\S]*100% 0/);
  assert.match(css, /\.academicTowerShell \.academicTowerHeader\{[\s\S]*padding-top:18px/);
  assert.match(css, /\.academicTowerHeader \.academicTowerBack\{/);
  assert.match(css, /color:#2f3436/);
  assert.match(css, /background:#f7f3eb/);
  assert.match(css, /\.academicTowerFloors/);
  assert.match(css, /\.academicFloorTab/);
  assert.match(html, /id="academicTowerFloors"/);
  assert.match(content, /floors:\s*\[/);
  assert.match(hub, /function isRoomVisible\(room, progress\)/);
  assert.match(hub, /hasRainPassed/);
  assert.match(hub, /academic-tower-ran-village-intro/);
  assert.match(hub, /academicFloorTab/);
  assert.match(hub, /function renderFloor\(/);
  assert.doesNotMatch(hub, /function renderFloorOne\(/);
  assert.match(hub, /summary\.textContent = `\$\{floor\.themeKo\} · \$\{floor\.noteKo\}`/);
});

test('Academic Tower sky stays outside the warm tower shell and outside other views', () => {
  const css = read('src/academic-tower.css');
  const towerView = /body:has\(> #app > #academicTowerView:not\(\[hidden\]\)\)/;
  assert.match(css, /Academic Tower exterior sky/);
  assert.match(css, towerView);
  assert.match(css, /--tower-sky-top:#dfeaf4/);
  assert.match(css, /linear-gradient\(180deg,var\(--tower-sky-top\)/);
  assert.match(css, /radial-gradient\(ellipse 48% 17%/);
  assert.match(css, /pointer-events:none/);
  assert.doesNotMatch(css, /\.academicTowerShell::(?:before|after)/);
  assert.doesNotMatch(css, /(?:^|\})body\{[^}]*--tower-sky/s);
});

test('browser entrypoints load the tower in dependency order and expose a dedicated hub', () => {
  const html = read('index.html');
  const content = html.indexOf('academic-tower-content.js');
  const journey = html.indexOf('academic-tower-journey-content.js');
  const progress = html.indexOf('journey-progress.js');
  const runtime = html.indexOf('academic-tower-runtime.js');
  const hub = html.indexOf('academic-tower-hub-runtime.js');
  const flow = html.indexOf('flow-runtime.js');
  assert.ok(content > html.indexOf('north-forest-content.js'));
  assert.ok(content < journey && journey < progress);
  assert.ok(runtime < hub && hub < flow);
  assert.match(html, /id="academicTowerView"/);
  assert.match(html, /academic-tower\.css\?v=\d{8}-[a-z0-9]+/);
  assert.match(html, /academic-tower-journey-content\.js\?v=\d{8}-[a-z0-9-]+/);
  assert.match(html, /academic-tower-hub-runtime\.js\?v=\d{8}-[a-z0-9]+/);
  assert.match(html, /academic-tower-content\.js\?v=\d{8}-[a-z0-9]+/);
  assert.match(html, /academic-tower-runtime\.js\?v=\d{8}-[a-z0-9]+/);
  assert.match(html, /lexicon-content\.js\?v=\d{8}-[a-z0-9-]+/);
  assert.match(html, /story-pronunciation-content\.js\?v=\d{8}-[a-z0-9]+/);
  assert.match(read('src/flow-runtime.js'), /returnTargetFor/);
  assert.match(read('src/app.js'), /research-city'\?'academic-tower/);
});

for (const suffix of ['03a-ran-family']) test(`${suffix}: retains semantic decisions and persists every draft`, () => {
  const M=mechanics(), config=vm.runInContext(`STAGES.find(s=>s.id==='academic-tower-turn-${suffix}').academicTower`,contentContext());
  const before=JSON.stringify(config); let state=M.createState(config);
  const act=(type,value)=>{const result=M.applyAction(config,state,{type,value});state=plain(result.state);return result;};
  if(config.introduction) {
    assert.equal(state.phase,'work');assert.equal(state.introRead,true);
    assert.equal(act('select-character','然而:然').changed,false);
  }
  for(const task of config.tasks) {
    if(task.type!=='read') assert.equal(act('meaning-confirm').changed,false);
    if(task.relations) act('meaning-relation',task.relation);
    if(task.slots.length) {
    for(const slot of task.slots){act('meaning-slot',slot.id);act('meaning-source',task.sources.find(s=>s.id!==task.answer[slot.id]).id);}
    assert.equal(act('meaning-confirm').correct,false);
    assert.equal(state.phase,'work'); assert.equal(M.isSolved(config,state),false);
    assert.deepEqual(plain(M.normalizeMeaning(config,state)),state,'round trip retains wrong draft');
    for(const slot of task.slots){act('meaning-slot',slot.id);act('meaning-source',task.answer[slot.id]);}
    }
    if(task.relations) {
      const wrong=task.relations.find(r=>r.id!==task.relation);
      act('meaning-relation',wrong.id);assert.equal(act('meaning-confirm').correct,false);
      assert.equal(state.relation,wrong.id,'wrong relationship remains editable');
      act('meaning-relation',task.relation); assert.equal(state.lastCheck,null);
    }
    assert.equal(act('meaning-confirm').correct,true);
    if(state.phase==='review')act('meaning-next');
  }
  assert.equal(M.isSolved(config,state),true);
  assert.equal(JSON.stringify(config),before,'sources are immutable');
  const broken=plain(state);broken.answers[config.tasks[0].id]=null;
  assert.equal(M.isSolved(config,broken),false);
  assert.equal(M.normalizeMeaning(config,broken).taskIndex,0);
  const old={kind:config.kind,schemaVersion:config.schemaVersion,caseIndex:1,phase:'review'};
  const migrated=M.normalizeMeaning(config,old);
  assert.equal(migrated.kind,'meaning-links');assert.equal(migrated.taskIndex,0);assert.ok(migrated.migrationNotice);
});

test('03 preserves valence independence across negative-matched 果然 and positive-surprising 竟然', () => {
  const c = vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03-expectation').academicTower", contentContext());
  assert.equal(c.kind, 'reading-v03');
  assert.deepEqual(plain(c.terms), ['果然', '竟然']);
  assert.deepEqual(plain(c.tasks.map(t => t.id)), [
    'f1-exp-lab', 'f1-exp-forward-neg-match', 'f1-exp-forward-pos-surprise', 'f1-exp-scope', 'f1-exp-reading'
  ]);
  assert.equal(c.tasks[1].sign, 'guoran');
  assert.equal(c.tasks[2].sign, 'jingran');
  assert.match(c.tasks[4].paragraph, /果然/);
  assert.match(c.tasks[4].paragraph, /竟然/);
});

test('05 runs clean connector-cloze covering all five Floor 1 expressions, post-answer FlowSigns, and SaveData round-trip', () => {
  const ctx = contentContext();
  load(ctx, 'src/flow-signs.js');
  load(ctx, 'src/save-data.js');
  const M = mechanics(), S = ctx.SaveData, FlowSigns = ctx.FlowSigns;
  const stage = vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-05-synthesis')", ctx);
  const config = stage.academicTower;
  assert.equal(config.kind, 'connector-cloze');
  assert.equal(config.schemaVersion, 2);
  assert.equal(config.tasks, undefined, 'legacy meaning-links tasks override must be removed');
  assert.deepEqual(plain(config.blanks.map(b => b.id)), ['r1', 'r2-a', 'r2-b', 'r3-a', 'r3-b', 's-a', 's-b', 'dispatch']);
  const connectors = config.blanks.filter(b => b.kind !== 'decision');
  assert.deepEqual([...new Set(connectors.map(b => b.correctConnectorId))].sort(), ['反而', '竟然', '果然', '然而', '卻'].sort());
  for (const b of connectors) {
    assert.ok(b.sign && FlowSigns.has(b.sign), `${b.id} must declare valid FlowSign`);
    assert.doesNotMatch(b.questionKo || '', /놀라움의 평가|피해를 추가로|효과를 기대한 조작|문장 사이에서 대조/, `${b.id} must not have meta-spoiler prompt`);
  }

  let state = plain(M.createState(config, () => .25));
  const act = (type, value) => {
    const r = M.applyAction(config, state, { type, value });
    state = plain(r.state);
    return r;
  };
  const stageIndex = vm.runInContext("STAGES.findIndex(s=>s.id==='academic-tower-turn-05-synthesis')", ctx);
  const progress = { seenStories: ['chapter1-room-finale'], completedStages: ['stage-5'], completedMilestones: ['chapter1-complete'], acknowledgedNodes: [], stageOutcomes: {}, lastLocation: { view: 'world' } };
  const map = new Map([[S.STORAGE_KEYS.journey, JSON.stringify(progress)]]);
  const storage = { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };

  for (const blank of config.blanks) {
    assert.equal(config.blanks[state.blankIndex].id, blank.id);
    assert.equal(act('submit-connector').changed, false);
    const wrong = blank.options.find(opt => opt !== blank.correctConnectorId);
    act('select-connector', wrong);
    const wrongRes = act('submit-connector');
    assert.equal(wrongRes.correct, false);
    assert.ok(wrongRes.feedback.length > 0);
    assert.equal(state.phase, 'choose-connector');

    act('select-connector', blank.correctConnectorId);
    const rightRes = act('submit-connector');
    assert.equal(rightRes.correct, true);
    assert.ok(state.completedBlankIds.includes(blank.id));

    // Verify SaveData backup/restore round-trip at every blank.
    const tactical = { stageIndex, state: { academicTower: state }, history: [], completed: ['stage-5'], selected: false, inspect: false };
    storage.setItem(S.STORAGE_KEYS.tactical, JSON.stringify(tactical));
    const backup = plain(S.createBackup(storage, { createdAt: '2026-12-01T08:00:00Z', build: 'test' }));
    assert.equal(S.validateBackup(backup).ok, true);
    S.restoreBackup(storage, backup);
    assert.deepEqual(JSON.parse(storage.getItem(S.STORAGE_KEYS.tactical)).state.academicTower, state);

    if (state.phase === 'review') act('next-blank');
  }
  assert.equal(M.isSolved(config, state), true);

  // Legacy meaning-links save for 05 is cleanly rejected as invalid connector-cloze state.
  const oldMeaning = { kind: 'meaning-links', schemaVersion: 1, taskIndex: 5, phase: 'work', placements: {}, answers: {} };
  assert.equal(M.isValidState(config, oldMeaning), false);
});

test('meaning drafts, confirmed links and history survive backup/restore without touching other progress',()=>{
 const ctx=contentContext();load(ctx,'src/save-data.js');const S=ctx.SaveData,M=mechanics();
 const configs=vm.runInContext("STAGES.filter(s=>s.academicTower?.tasks && s.academicTower.kind!=='reading-v03').map(s=>({index:STAGES.indexOf(s),config:s.academicTower}))",ctx);
 const progress={seenStories:['chapter1-room-finale'],completedStages:['stage-5'],completedMilestones:['chapter1-complete'],acknowledgedNodes:[],stageOutcomes:{'market-stage-1':{choice:'keep'}},lastLocation:{view:'world'}};
 const map=new Map([[S.STORAGE_KEYS.journey,JSON.stringify(progress)]]);
 const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 for(const {index,config} of configs){
  let state=plain(M.createState(config));const history=[];
  const check=()=>{
   const tactical={stageIndex:index,state:{academicTower:state},history,completed:['stage-5'],selected:false,inspect:false};
   storage.setItem(S.STORAGE_KEYS.tactical,JSON.stringify(tactical));
   const before=JSON.stringify([...map]);const backup=plain(S.createBackup(storage,{createdAt:'2026-10-25T08:00:00Z',build:'test'}));
   assert.equal(S.validateBackup(backup).ok,true);S.restoreBackup(storage,backup);
   assert.equal(JSON.stringify([...map]),before);assert.deepEqual(JSON.parse(storage.getItem(S.STORAGE_KEYS.journey)),progress);
   assert.deepEqual(JSON.parse(storage.getItem(S.STORAGE_KEYS.tactical)).state.academicTower,state);
  };
  const act=(type,value)=>{history.push({academicTower:plain(state)});state=plain(M.applyAction(config,state,{type,value}).state);check();};
  check();
  if(config.introduction)act('start-compare');
  for(const task of config.tasks){
   if(config.villageResearch && state.phase==='scene'){
    state.sceneIndex=1;check(); // Mid-dialogue progress must also survive backup.
    act('meaning-scene-finish');
    if(task.id==='village-paper')continue;
   }
   if (task.type==='cloze') {
    for(const slot of task.slots){
     act('meaning-cloze-slot',slot.id);act('meaning-cloze-place',task.answer[slot.id]);
    }
   } else {
    for(const slot of task.slots){act('meaning-slot',slot.id);act('meaning-source',task.answer[slot.id]);}
    if(task.relations)act('meaning-relation',task.relation);
   }
   act('meaning-confirm');if(state.phase==='review')act('meaning-next');
  }
  assert.equal(M.isSolved(config,state),true);
 }
});

test('Floor 1 reading-v03 rooms recover safely from legacy meaning-links and claim/expectation saves', () => {
  const ctx = contentContext();
  load(ctx, 'src/flow-signs.js');
  load(ctx, 'src/academic-tower-v03-runtime.js');
  const V = ctx.AcademicTowerV03, M = mechanics();
  for (const suffix of ['01-que', '02-raner', '03-expectation', '04-faner']) {
    const config = vm.runInContext(`STAGES.find(s=>s.id==='academic-tower-turn-${suffix}').academicTower`, ctx);
    for (const legacy of [
      { kind: 'meaning-links', schemaVersion: 1, taskIndex: 1, phase: 'review', placements: {}, answers: {} },
      { kind: 'claim-revision', schemaVersion: 3, caseIndex: 1, phase: 'revision' },
      { kind: 'expectation-sort', schemaVersion: 1, caseIndex: 2, phase: 'sort' },
      { kind: 'replacement-link', schemaVersion: 2, caseIndex: 1, phase: 'place-results' }
    ]) {
      assert.equal(M.isValidState(config, legacy), false);
      const recovered = V.normalizeState(legacy, config);
      assert.deepEqual(plain(recovered), plain(V.createState(config)));
    }
  }
  const ran = vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03a-ran-family').academicTower", ctx);
  const broken = plain(M.createState(ran)); broken.selectedCharacter = 42; broken.phase = 'work';
  assert.equal(M.normalizeMeaning(ran, broken).phase, 'work');
  assert.ok(ran.tasks.filter(t => t.type === 'read').every(t => t.slots.length === 0 && !t.relations));
});

test('03A migrates old discovery without discarding later work and enters observation after the story',()=>{
 const M=mechanics(),c=vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03a-ran-family').academicTower",contentContext());
 const old=plain(M.createState(c));delete old.introRead;old.phase='notice';old.selectedCharacter={'然而':'而'};
 assert.equal(M.normalizeMeaning(c,old).phase,'work');
 old.phase='work';old.taskIndex=1;old.answers[c.tasks[0].id]={placements:{},relation:null};
 const migrated=M.normalizeMeaning(c,old);assert.equal(migrated.taskIndex,1);assert.equal(migrated.phase,'work');assert.equal(migrated.introRead,true);
 assert.equal(M.createState(c).phase,'work');assert.equal(M.createState(c).introRead,true);
 assert.equal(Object.keys(c.characterGuides).length,7);
 assert.ok(c.tasks.filter(t=>t.id.startsWith('observe-')).every(t=>t.characterGuide?.clue && t.characterGuide?.meaning));
 assert.ok(c.tasks.filter(t=>t.id.startsWith('apply-')).every(t=>!t.characterGuide));
});

test('01 and 02 contrast within-sentence 卻 against 而且 and cross-record 然而', () => {
  const ctx = contentContext();
  const c1 = vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-01-que').academicTower", ctx);
  const c2 = vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-02-raner').academicTower", ctx);
  assert.deepEqual(plain(c1.terms), ['卻', '而且']);
  assert.deepEqual(plain(c2.terms), ['卻', '然而']);
  assert.deepEqual(plain(c1.tasks.map(t => t.kind)), ['contrast-lab', 'forward-clause', 'in-text-scope', 'reading']);
  assert.deepEqual(plain(c2.tasks.map(t => t.kind)), ['contrast-lab', 'forward-clause', 'in-text-scope', 'reading']);
});


test('03B follows 03A result and remains independent of 04 and 05',()=>{
  const ctx=contentContext(), P=vm.runInContext('JourneyProgress',ctx);
  const progress=partial=>P.normalize(partial);
  const intro=P.getNode('story:academic-tower-ran-village-intro');
  const stage=P.getNode('stage:academic-tower-turn-03b-ran-village');
  const outcome=P.getNode('story:academic-tower-ran-village-result');
  const before=progress({completedStages:['academic-tower-turn-02-raner','academic-tower-turn-03-expectation']});
  const afterStage=progress({completedStages:[...before.completedStages,'academic-tower-turn-03a-ran-family']});
  const afterResult=progress({...afterStage,seenStories:['academic-tower-ran-result']});
  const afterMarket=progress({...afterResult,seenStories:['academic-tower-ran-result','market-after-m4']});
  const afterFive=progress({...afterResult,completedStages:[...afterResult.completedStages,'academic-tower-turn-05-synthesis'],completedMilestones:['academic-tower-turn-foundation']});
  assert.equal(P.isJourneyVisible(intro,before),false);
  assert.equal(P.isAvailable(intro,before),false);
  assert.equal(P.isAvailable(intro,afterStage),false);
  assert.equal(P.isAvailable(intro,afterResult),false,'03B needs Market M4 as well as 03A');
  assert.equal(P.isAvailable(intro,afterMarket),true);
  assert.equal(P.isAvailable(intro,afterFive),false,'finishing Tower 05 is not a substitute for Market M4');
  assert.deepEqual(plain(stage.requires),['story:academic-tower-ran-village-intro']);
  assert.deepEqual(plain(outcome.requires),['stage:academic-tower-turn-03b-ran-village']);
  assert.deepEqual(plain(P.getNode('stage:academic-tower-turn-04-faner').requires),['story:academic-tower-turn-before-faner']);
  const stories=vm.runInContext('JourneyContent.STORIES',ctx);
  assert.equal(stories['academic-tower-ran-village-intro'].beats.length,15);
  assert.ok(stories['academic-tower-ran-village-intro'].beats.some(x=>x.zh.includes('便當')));
  assert.ok(stories['academic-tower-ran-village-intro'].beats.some(x=>x.zh.includes('訪客簿')));
  assert.ok(stories['academic-tower-ran-village-result'].beats.some(x=>x.zh.includes('一起吃')));
  assert.ok(stories['academic-tower-ran-village-result'].beats.some(x=>x.zh.includes('不盡然')));
});

test('03B choices, pure reading and confirmed state survive resume without affecting old stages',()=>{
  const ctx=contentContext(), M=mechanics();
  const config=vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03b-ran-village').academicTower",ctx);
  assert.equal(config.kind,'meaning-links');assert.equal(config.schemaVersion,1);
  assert.equal(config.tasks.length,6);
  assert.deepEqual(plain(config.tasks.map(t=>t.id)),[
    'village-path','village-paper','village-assumption',
    'village-concession','village-scope','village-reread'
  ]);
  assert.deepEqual(plain(config.tasks.filter(t=>t.type==='read').map(t=>t.id)),['village-paper']);
  assert.equal(config.tasks[5].type,'cloze');
  assert.ok(config.tasks[0].relations.every(t=>t.text.includes('仍然')));
  assert.ok(config.tasks[3].choicePrefix.includes('固然'));
  assert.equal(config.scenes.paper.beats.length,5);
  assert.equal(config.scenes.market.beats.length,4);
  assert.ok(config.tasks.every(t=>!t.reaction && !t.readBeats));
  let state=plain(M.createState(config,()=>.25)),order=plain(state.optionOrders);
  const action=(type,value)=>{const r=M.applyAction(config,state,{type,value});state=plain(r.state);return r;};
  assert.equal(state.phase,'work');assert.deepEqual(state.answers,{});
  for(const [index,task] of config.tasks.entries()){
    assert.equal(state.taskIndex,index);
    if(index===1){
      assert.equal(state.phase,'scene');
      assert.equal(state.sceneId,'paper');
      assert.equal(action('meaning-confirm').changed,false);
      // The narrative position belongs in the saved tactical state.
      state.sceneIndex=3;
      assert.equal(M.normalizeMeaning(config,state).sceneIndex,3);
      action('meaning-scene-finish');
      assert.equal(state.taskIndex,2);
      assert.equal(state.phase,'work');
      assert.ok(state.answers['village-paper']);
      assert.ok(state.seenScenes.includes('paper'));
      continue;
    }
    if(index===4){
      assert.equal(state.phase,'scene');
      assert.equal(state.sceneId,'market');
      assert.equal(action('meaning-confirm').changed,false);
      action('meaning-scene-finish');
      assert.equal(state.phase,'work');
      assert.equal(state.taskIndex,4);
      assert.ok(state.seenScenes.includes('market'));
    }
    if(task.type==='cloze'){
      assert.equal(action('meaning-confirm').changed,false);
      for(const slot of task.slots){
        action('meaning-cloze-slot',slot.id);
        assert.equal(action('meaning-cloze-place',task.answer[slot.id]).changed,true);
      }
      assert.equal(action('meaning-confirm').correct,true);
      assert.equal(state.phase,'complete');
      continue;
    }
    if(task.type==='read'){
      assert.equal(action('meaning-confirm').correct,true);
      assert.equal(state.phase,'complete');
      continue;
    }
    const options=task.targets||task.relations;
    const correct=task.targets?task.answer.to:task.relation;
    const wrong=options.find(x=>x.id!==correct).id;
    assert.equal(action('meaning-confirm').changed,false);
    action(task.targets?'meaning-source':'meaning-relation',wrong);
    assert.equal(action('meaning-confirm').correct,false);
    assert.equal(state.phase,'work');
    assert.deepEqual(plain(M.normalizeMeaning(config,state)),state);
    action(task.targets?'meaning-source':'meaning-relation',correct);
    assert.equal(action('meaning-confirm').correct,true);
    assert.equal(state.phase,'review');
    action('meaning-next');
    assert.deepEqual(state.optionOrders,order);
  }
  assert.equal(M.isSolved(config,state),true);
  const initial=plain(M.createState(config,()=>.8));
  assert.deepEqual(initial.answers,{});assert.equal(initial.taskIndex,0);
  assert.equal(M.isSolved(config,initial),false);
  const damaged=plain(state);delete damaged.answers['village-path'];
  assert.equal(M.normalizeMeaning(config,damaged).taskIndex,0);
  const existingT2=plain(M.createState(config,()=>.5));
  existingT2.answers['village-path']={placements:{},relation:'road-used'};
  existingT2.taskIndex=1;existingT2.phase='work';
  delete existingT2.sceneId;delete existingT2.seenScenes;delete existingT2.sceneIndex;
  const convertedT2=plain(M.normalizeMeaning(config,existingT2));
  assert.equal(convertedT2.phase,'scene');
  assert.equal(convertedT2.sceneId,'paper');
  assert.deepEqual(convertedT2.answers['village-path'],{placements:{},relation:'road-used'});
  const existingT5=plain(state);
  existingT5.phase='work';existingT5.taskIndex=4;
  delete existingT5.answers['village-scope'];
  delete existingT5.answers['village-reread'];
  delete existingT5.seenScenes;delete existingT5.sceneId;delete existingT5.sceneIndex;
  const convertedT5=plain(M.normalizeMeaning(config,existingT5));
  assert.equal(convertedT5.phase,'scene');
  assert.equal(convertedT5.sceneId,'market');
  assert.ok(convertedT5.answers['village-concession']);

});


test('03B work surfaces distinguish boy notes, researcher draft, quoted folder evaluation and joint record',()=>{
  const ctx=contentContext();
  const stage=vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03b-ran-village')",ctx);
  const tasks=Object.fromEntries(stage.academicTower.tasks.map(task=>[task.id,task]));
  const names={
    'village-path':['소년의 비교 메모','소년의 메모 남기기','observe'],
    'village-assumption':['소년의 검토 표시','작성자의 주장 표시','decision'],
    'village-concession':['연구원의 해설 초안','연구원의 문장 이어 쓰기','interpretation'],
    'village-scope':['봉투 평가의 검토문','과장된 평가 고치기','decision']
  };
  for(const [taskId,[label,button,kind]] of Object.entries(names)){
    const task=tasks[taskId];
    assert.equal(task.workLabel,label,taskId);
    assert.equal(task.confirmLabel,button,taskId);
    assert.equal(task.workKind,kind,taskId);
    assert.ok(task.question.length>10,taskId);
    assert.doesNotMatch(task.workLabel,/^나의|^내 /,taskId);
  }
  assert.ok(tasks['village-path'].question.includes('소년이'));
  assert.ok(tasks['village-assumption'].question.includes('소년은'));
  assert.ok(tasks['village-concession'].question.includes('연구원이 적은'));
  assert.ok(tasks['village-concession'].workContext.includes('소년이 본'));
  assert.ok(tasks['village-concession'].choicePrefix.includes('固然'));
  assert.equal(tasks['village-concession'].prefixLabel,'연구원이 적기 시작한 문장');
  assert.ok(tasks['village-scope'].workContext.includes('검토하려고 옮겨 적었어'));
  assert.ok(tasks['village-scope'].workContext.includes('결론은 아니야'));
  assert.equal(tasks['village-scope'].draftLabel,'봉투 평가를 요약한 검토용 문장');
  assert.equal(tasks['village-scope'].sourceLabel,'봉투 원문');
  assert.equal(tasks['village-reread'].sources[0].label,'옛 지도에 표시된 것');
  assert.equal(tasks['village-reread'].workLabel,'두 사람의 공동 연구 기록');
  assert.equal(tasks['village-reread'].workKind,'restore');
  assert.equal(tasks['village-reread'].type,'cloze');
  assert.ok(stage.rule.includes('소년의 경험'));
  assert.ok(!stage.rule.includes('내 경험'));
  // The in-world author is presentation content, not a new completion state.
  const M=mechanics(), before=plain(M.createState(stage.academicTower,()=>.1));
  assert.equal(before.schemaVersion,1);
  assert.deepEqual(before.answers,{});
});


test('03B final record places five unique words, reveals only incorrect slots, and can swap without resetting',()=>{
  const ctx=contentContext(), M=mechanics();
  const config=vm.runInContext("STAGES.find(s=>s.id==='academic-tower-turn-03b-ran-village').academicTower",ctx);
  const task=config.tasks[5];
  assert.equal(task.type,'cloze');
  assert.equal(task.blanks.length,5);
  assert.equal(task.slots.length,5);
  assert.deepEqual(plain(task.blanks.map(x=>x.section)),[
    '연구실에서 있었던 일','옛 쪽지 · 작성자 미상의 주장',
    '소년과 연구원의 공동 해설','소년과 연구원의 공동 해설','소년과 연구원의 공동 해설'
  ]);
  assert.equal(new Set(task.wordBank).size,5);
  assert.deepEqual([...task.wordBank].sort(),Object.values(task.answer).sort());
  assert.match(task.blanks[1].before,/「/);
  assert.match(task.blanks[1].after,/」/);
  assert.ok(task.blanks.every(blank=>!Object.values(task.answer).some(word=>
    blank.before.includes(word)||blank.after.includes(word))));
  assert.ok(!task.sources.some(item=>task.wordBank.some(word=>item.text.includes(word))),
    'original evidence must not give away five cloze answers');

  let state=plain(M.createState(config,()=>.0));
  const originalOrder=plain(state.optionOrders[task.id]);
  assert.equal(originalOrder.length,5);
  assert.deepEqual([...originalOrder].sort(),[...task.wordBank].sort());
  const past=config.tasks.slice(0,5);
  state.taskIndex=5;state.phase='work';state.seenScenes=['paper','market'];
  state.answers=Object.fromEntries(past.map(t=>[t.id,{
    placements:plain(t.answer),relation:t.relation||null
  }]));
  state.placements={};state.slot=null;state.lastCheck=null;
  const a=(type,value)=>{
    const result=M.applyAction(config,state,{type,value});
    state=plain(result.state);return result;
  };
  assert.equal(M.normalizeMeaning(config,state).slot,'incident');
  assert.equal(state.clozeMenuOpen,false);
  assert.equal(a('meaning-confirm').changed,false);
  assert.equal(a('meaning-cloze-reset').changed,false);
  assert.equal(a('meaning-cloze-place','仍然').changed,false,'a closed dropdown cannot place words');
  assert.equal(a('meaning-cloze-slot','incident').changed,true,'tapping first blank opens its dropdown');
  assert.equal(state.clozeMenuOpen,true);
  assert.deepEqual(plain(M.normalizeMeaning(config,state)),state,'open dropdown survives reload');
  assert.equal(a('meaning-cloze-slot','incident').changed,true,'tapping again closes dropdown');
  assert.equal(state.clozeMenuOpen,false);
  assert.equal(a('meaning-cloze-slot','incident').changed,true);
  assert.equal(a('meaning-cloze-close').changed,true);
  assert.equal(state.clozeMenuOpen,false);
  assert.deepEqual(state.placements,{});
  for(const word of ['仍然','突然']){
    assert.equal(a('meaning-cloze-slot',state.slot).changed,true);
    assert.equal(state.clozeMenuOpen,true);
    assert.equal(a('meaning-cloze-place',word).changed,true);
    assert.equal(state.clozeMenuOpen,false);
  }
  assert.deepEqual(state.placements,{incident:'仍然',claim:'突然'});
  assert.equal(state.slot,'continuity');
  assert.equal(a('meaning-cloze-reset').changed,true);
  assert.deepEqual(state.placements,{});
  assert.equal(state.slot,'incident');
  assert.equal(a('meaning-confirm').changed,false);

  for(const word of ['仍然','突然','當然','固然','不盡然']){
    assert.equal(a('meaning-cloze-slot',state.slot).changed,true);
    assert.equal(a('meaning-cloze-place',word).changed,true);
    assert.equal(state.clozeMenuOpen,false);
  }
  const wrong=plain(state),firstOrder=plain(state.optionOrders);
  assert.equal(a('meaning-confirm').correct,false);
  assert.equal(state.phase,'work');
  assert.equal(state.lastCheck.step,'cloze');
  assert.equal(state.lastCheck.correct,false);
  assert.deepEqual(state.placements,wrong.placements);
  assert.deepEqual(plain(M.normalizeMeaning(config,state)),state);
  assert.deepEqual(state.optionOrders,firstOrder);
  assert.equal(M.isSolved(config,state),false);
  a('meaning-cloze-slot','incident');
  assert.equal(state.clozeMenuOpen,true);
  assert.equal(state.lastCheck.step,'cloze','opening the list does not dismiss the incorrect verdict');
  a('meaning-cloze-place','突然');
  assert.equal(state.placements.incident,'突然');
  assert.equal(state.placements.claim,'仍然');
  assert.equal(state.lastCheck,null);
  a('meaning-cloze-slot','claim');
  a('meaning-cloze-place','當然');
  assert.equal(state.placements.claim,'當然');
  assert.equal(state.placements.continuity,'仍然');
  assert.equal(state.clozeMenuOpen,false);
  assert.equal(a('meaning-confirm').correct,true);
  assert.equal(state.phase,'complete');
  assert.equal(M.isSolved(config,state),true);
  assert.deepEqual(state.answers[task.id].placements,plain(task.answer));
  assert.deepEqual(plain(M.normalizeMeaning(config,state)),state);

  // Existing incomplete T6 saves (the old read-only task) retain all prior
  // progress but must redo five blanks instead of being auto-awarded success.
  const legacy=plain(wrong);
  legacy.phase='complete';legacy.placements={};
  legacy.answers[task.id]={placements:{},relation:null};
  const migrated=plain(M.normalizeMeaning(config,legacy));
  assert.equal(migrated.taskIndex,5);
  assert.equal(migrated.phase,'work');
  assert.equal(migrated.slot,'incident');
  assert.equal(migrated.clozeMenuOpen,false);
  assert.equal(migrated.answers[task.id],undefined);
  assert.equal(Object.keys(migrated.answers).length,5);
});

test('Academic Tower display serial numbers align 1:1 across rooms, stage kickers, plannedSlots, and journey notes', () => {
  const ctx = contentContext();
  const data = vm.runInContext(`(() => ({
    floors: AcademicTowerContent.bundle.floors,
    rooms: AcademicTowerContent.bundle.rooms,
    stages: STAGES.filter(s => s.id.startsWith('academic-tower-turn-')).map(s => ({ id: s.id, kicker: s.kicker })),
    branchNote: JourneyContent.JOURNEY
      .find(c => c.id === 'academic-tower-research').sections[0].sequence
      .find(n => n.id === 'academic-tower-turn-02-raner').timelineNote
  }))()`, ctx);

  const floorByNum = new Map(plain(data.floors).map(f => [f.floor, f]));
  const stageById = new Map(plain(data.stages).map(s => [s.id, s]));
  const expectedCodes = {
    'academic-tower-turn-01-que': '1-1',
    'academic-tower-turn-02-raner': '1-2',
    'academic-tower-turn-03-expectation': '1-3',
    'academic-tower-turn-04-faner': '1-4',
    'academic-tower-turn-05-synthesis': '1-5',
    'academic-tower-turn-03d-concession': '2-1',
    'academic-tower-turn-03a-ran-family': '2-2',
    'academic-tower-turn-03b-ran-village': '2-3',
    'academic-tower-turn-04b-er-progression': '3-1',
    'academic-tower-turn-04a-er-family': '3-2',
    'academic-tower-turn-03c-epistemic': '4-1'
  };

  for (const room of plain(data.rooms)) {
    const code = expectedCodes[room.id];
    assert.ok(code, `unexpected room id: ${room.id}`);
    assert.equal(room.floorCode, code, `${room.id} floorCode`);
    assert.equal(room.number, code, `${room.id} number must match floorCode`);
    const floor = floorByNum.get(room.floor);
    const expectedKicker = `학술탑 · ${floor.labelKo} ${floor.nameKo} ${code}`;
    assert.equal(stageById.get(room.id).kicker, expectedKicker, `${room.id} kicker`);
    assert.doesNotMatch(stageById.get(room.id).kicker, /방향이 바뀌는 문장|선택 연구|03A|03B|04A/);
  }

  assert.deepEqual(floorByNum.get(2).plannedSlots.map(s => s.code), ['2-4']);
  assert.deepEqual(floorByNum.get(3).plannedSlots.map(s => s.code), ['3-3', '3-4']);
  assert.deepEqual(floorByNum.get(4).plannedSlots.map(s => s.code), ['4-2']);
  assert.deepEqual(floorByNum.get(5).plannedSlots.map(s => s.code), ['5-1', '5-2', '5-3']);
  assert.equal(data.branchNote, '1-2와 1-3은 어느 쪽부터 살펴봐도 좋아.');
});
