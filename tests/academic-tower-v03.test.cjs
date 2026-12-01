'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const FlowSigns = require('../src/flow-signs.js');
const AcademicTowerV03 = require('../src/academic-tower-v03-runtime.js');

function sampleStage() {
  const config = {
    kind: 'reading-v03',
    schemaVersion: 1,
    terms: ['固然', '雖然', '縱然', '依然'],
    tasks: [
      {
        id: 'sample-lab',
        kind: 'contrast-lab',
        title: '양보와 지속 표지판',
        variants: [
          {
            id: 'guran',
            sign: 'guran',
            label: '固然',
            pron: 'ㄍㄨˋ ㄖㄢˊ',
            meaning: '물론 ~이기는 하지만',
            sentence: '這家老書店固然藏書豐富，但房租連年調漲，老闆很難再撐下去。',
            markers: ['固然', '但'],
            flowNote: '앞의 장점을 인정해 올린 뒤 더 무거운 한계로 저울을 기울인다.',
            gloss: [
              { word: '藏書', pron: 'ㄘㄤˊ ㄕㄨ', meaningKo: '장서', inferHintKo: '서점이 보유한 책' },
              { word: '調漲', pron: 'ㄊㄧㄠˊ ㄓㄤˇ', meaningKo: '인상되다', inferHintKo: '임대료가 오름' }
            ]
          },
          {
            id: 'suiran',
            sign: 'suiran',
            label: '雖然',
            pron: 'ㄙㄨㄟ ㄖㄢˊ',
            meaning: '비록 ~이지만',
            sentence: '這台二手相機雖然外殼有些刮痕，但鏡頭保養得相當仔細。',
            markers: ['雖然', '但'],
            flowNote: '앞 사실을 지우지 않고 넘어 뒤 사실로 이어진다.',
            gloss: [
              { word: '刮痕', pron: 'ㄍㄨㄚ ㄏㄣˊ', meaningKo: '긁힌 자국', inferHintKo: '중고 외관의 흠집' }
            ]
          },
          {
            id: 'zongran',
            sign: 'zongran',
            label: '縱然',
            pron: 'ㄗㄨㄥˋ ㄖㄢˊ',
            meaning: '설령 ~하더라도',
            sentence: '縱然將來捷運延伸到郊區，老茶行也會有熟客特地造訪。',
            markers: ['縱然', '也'],
            flowNote: '극단적 가정에도 뒤 결론은 흔들리지 않는다.'
          },
          {
            id: 'yiran',
            sign: 'yiran',
            label: '依然',
            pron: 'ㄧ ㄖㄢˊ',
            meaning: '여전히',
            sentence: '這十年來夜市換了招牌，那攤老夫妻依然每天傍晚準時出攤。',
            markers: ['依然'],
            flowNote: '주변 변화 속에서도 한 줄기 습관이 변함없이 이어진다.'
          }
        ]
      },
      {
        id: 'sample-forward',
        kind: 'forward-clause',
        sign: 'guran',
        prefix: '舊圖上的標記固然能幫我們找出三十年前的水道走向，不過',
        markers: ['固然', '不過'],
        question: '앞 문장에 자연스럽게 이어질 중국어 구절은?',
        options: [
          {
            id: 'wrong-skip',
            textZh: '因此我們根本不必親自去現場查看現在的河道。',
            feedbackKo: '앞의 장점만으로 현장 확인을 생략하면 한계 전환과 맞지 않아.'
          },
          {
            id: 'right-limit',
            textZh: '經過幾次大雨沖刷與河岸改建，部分區段的流向恐怕已經不同了。',
            feedbackKo: ''
          }
        ],
        answer: 'right-limit',
        result: '옛 지도의 쓸모를 인정하면서도 변화된 현재 한계로 자연스럽게 전환했어.',
        gloss: [
          { word: '沖刷', pron: 'ㄔㄨㄥ ㄕㄨㄚ', meaningKo: '씻겨 깎이다' }
        ]
      },
      {
        id: 'sample-scope',
        kind: 'in-text-scope',
        sign: 'yiran',
        question: '시간이 지나도 이어지는 내용을 원문에서 눌러 보자.',
        segments: [
          { text: '雖然這十幾年來' },
          { id: 'seg-changed', text: '市集攤位換了好幾批主人', role: 'changed', roleLabel: '변화', feedbackKo: '이 구절은 바뀐 배경이야.' },
          { text: '，但' },
          { id: 'seg-same', text: '每天清晨進鎮的農戶依然走河邊老路', role: 'same', roleLabel: '지속', feedbackKo: '' },
          { text: '。' }
        ],
        answer: 'seg-same',
        result: '변화 서술 뒤의 지속되는 습관을 정확히 짚어 냈어.'
      },
      {
        id: 'sample-reading',
        kind: 'reading',
        paragraph: '雖然近幾年鎮外修了新路，老一輩的車夫依然偏愛河邊舊道。新路固然平整，但連日豪雨容易積水。縱然舊道彎路較多，雨季裡依然較為可靠。',
        question: '원문의 내용과 맞는 문장은?',
        options: [
          {
            id: 'wrong-always',
            textZh: '新路在任何天氣下都比舊道省時又可靠。',
            feedbackKo: '호우 때 저지대 침수 전환을 놓쳤어.'
          },
          {
            id: 'right-balanced',
            textZh: '新路平時固然好走，但豪雨易積水；舊道雨季依然較可靠。',
            feedbackKo: ''
          }
        ],
        answer: 'right-balanced',
        result: '양보와 지속의 흐름을 표지판 없이 읽어 냈어.',
        gloss: [
          { word: '豪雨', pron: 'ㄏㄠˊ ㄩˇ', meaningKo: '호우, 폭우' }
        ]
      }
    ]
  };
  return {
    id: 'academic-tower-test-v03',
    subtitle: '양보와 지속',
    words: ['固然', '雖然', '縱然', '依然'],
    completionAction: '연구 마무리',
    academicTower: config
  };
}

test('FlowSigns.svg supports { pending: true } while preserving default & mini output', () => {
  assert.equal(globalThis.FlowSigns, FlowSigns);
  const allIds = FlowSigns.ids();
  assert.ok(allIds.length >= 20);

  for (const id of allIds) {
    const normal = FlowSigns.svg(id);
    assert.match(normal, /^<svg class="fs-svg" /);
    assert.ok(!normal.includes('fs-pending'), `${id} normal should not include fs-pending`);

    const mini = FlowSigns.svg(id, { mini: true });
    assert.match(mini, /^<svg class="fs-svg fs-mini" /);

    const pending = FlowSigns.svg(id, { pending: true });
    assert.match(pending, /^<svg class="fs-svg fs-pending" /);
    assert.ok(pending.includes('opacity=".34"'), `${id} pending should fade outcome side`);
    assert.ok(pending.includes('stroke-dasharray='), `${id} pending should include dashed cue`);
    assert.ok(pending.includes('?'), `${id} pending should include subtle ? cue`);
  }

  assert.ok(FlowSigns.svg('guran', { pending: true }).includes('한계 ?'));
  assert.ok(FlowSigns.svg('zongran', { pending: true }).includes('유지될 결론 ?'));
  assert.ok(FlowSigns.svg('xianran', { pending: true }).includes('드러난 추론 ?'));
  assert.ok(FlowSigns.svg('bujinran', { pending: true }).includes('반례 한 조각 ?'));
  assert.ok(!FlowSigns.svg('guran', { pending: true }).includes('fs-tilt'));
  assert.equal(FlowSigns.svg('nonexistent', { pending: true }), '');
});

test('AcademicTowerV03 full state machine: contrast-lab -> forward-clause -> in-text-scope -> reading -> isSolved', () => {
  const stage = sampleStage();
  const cfg = stage.academicTower;
  assert.deepEqual(AcademicTowerV03.validateConfig(cfg, stage), { ok: true, errors: [] });

  let s = AcademicTowerV03.createState(cfg);
  assert.equal(AcademicTowerV03.isValidState(s, cfg), true);
  assert.equal(AcademicTowerV03.isSolved(s, cfg), false);

  // 1. contrast-lab: Layout A + tab exploration (by id and numeric index) + gloss drawer
  const labHtml = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(labHtml.includes('class="v03Tabs"'));
  assert.ok(labHtml.includes('class="v03MeaningBar"'));
  assert.ok(labHtml.includes('class="v03FlowStage"'));
  assert.ok(labHtml.includes('<mark>固然</mark>'));
  assert.ok(labHtml.includes('낯선 말 보기 (2)'));

  let r = AcademicTowerV03.applyAction(s, cfg, 'v03-toggle-gloss');
  assert.equal(r.changed, true);
  assert.equal(r.state.glossOpen, true);
  s = r.state;

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-gloss', '藏書');
  assert.equal(r.changed, true);
  assert.equal(r.state.activeGloss, '藏書');
  s = r.state;
  assert.ok(AcademicTowerV03.renderWorkbench(stage, cfg, s).includes('서점이 보유한 책'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-explore', 'suiran');
  assert.equal(r.changed, true);
  assert.equal(r.state.variant, 1);
  assert.equal(r.state.glossOpen, false);
  assert.equal(r.state.activeGloss, null);
  s = r.state;

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-explore', 3);
  assert.equal(r.changed, true);
  assert.equal(r.state.variant, 3);
  s = r.state;

  // Advance from contrast-lab
  assert.ok(AcademicTowerV03.footer(stage, cfg, s).includes('data-academic-action="v03-next"'));
  r = AcademicTowerV03.applyAction(s, cfg, 'v03-next');
  assert.equal(r.changed, true);
  assert.equal(r.state.index, 1);
  s = r.state;

  // 2. forward-clause: hidden sign before attempt -> wrong answer shows pending sign -> right answer solves
  const fcBefore = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(!fcBefore.includes('v03FlowStage'), 'flow sign must be hidden before attempt');
  assert.ok(!fcBefore.includes('<svg'));
  assert.equal(AcademicTowerV03.applyAction(s, cfg, 'v03-next').changed, false);

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-answer', 'wrong-skip');
  assert.equal(r.changed, true);
  assert.equal(r.correct, false);
  assert.equal(r.state.attempted, true);
  assert.equal(r.state.solved, false);
  s = r.state;

  const fcWrong = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(fcWrong.includes('v03FlowStage v03RevealPanel'));
  assert.ok(fcWrong.includes('fs-pending'), 'wrong forward-clause attempt must show pending sign');
  assert.ok(fcWrong.includes('한계 ?'));
  assert.ok(fcWrong.includes('다시 살펴보자'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-answer', 'right-limit');
  assert.equal(r.changed, true);
  assert.equal(r.correct, true);
  assert.equal(r.state.solved, true);
  s = r.state;

  const fcSolved = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(fcSolved.includes('v03TailRevealed'));
  assert.ok(!fcSolved.includes('fs-pending'), 'solved forward-clause must show complete sign');
  assert.ok(fcSolved.includes('더 큰 한계'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-next');
  assert.equal(r.changed, true);
  assert.equal(r.state.index, 2);
  s = r.state;

  // 3. in-text-scope: cannot check without selection -> select wrong + check -> select right + check
  const scopeBefore = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(!scopeBefore.includes('v03FlowStage'));
  assert.ok(!scopeBefore.includes('v03RoleLegend'));
  assert.equal(AcademicTowerV03.applyAction(s, cfg, 'v03-check-clause').changed, false);

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-select-clause', 'seg-changed');
  assert.equal(r.changed, true);
  assert.equal(r.state.selected, 'seg-changed');
  s = r.state;
  assert.ok(AcademicTowerV03.footer(stage, cfg, s).includes('data-academic-action="v03-check-clause"'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-check-clause');
  assert.equal(r.changed, true);
  assert.equal(r.correct, false);
  assert.equal(r.state.attempted, true);
  assert.equal(r.state.solved, false);
  s = r.state;
  const scopeWrong = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(scopeWrong.includes('v03FlowStage v03RevealPanel'));
  assert.ok(!scopeWrong.includes('v03RoleLegend'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-select-clause', 'seg-same');
  s = r.state;
  r = AcademicTowerV03.applyAction(s, cfg, 'v03-check-clause');
  assert.equal(r.changed, true);
  assert.equal(r.correct, true);
  assert.equal(r.state.solved, true);
  s = r.state;
  const scopeSolved = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(scopeSolved.includes('v03RoleLegend'));
  assert.ok(scopeSolved.includes('role-same'));

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-next');
  assert.equal(r.changed, true);
  assert.equal(r.state.index, 3);
  s = r.state;

  // 4. reading: NO <mark>, NO flow sign SVG, pure Traditional Chinese reading
  const readBefore = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(!readBefore.includes('<mark>'), 'reading must not highlight markers');
  assert.ok(!readBefore.includes('<svg'), 'reading must not show flow sign SVG');
  assert.ok(!readBefore.includes('v03FlowStage'));
  assert.equal(AcademicTowerV03.isSolved(s, cfg), false);

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-answer', 'wrong-always');
  assert.equal(r.correct, false);
  assert.equal(AcademicTowerV03.isSolved(r.state, cfg), false);
  s = r.state;

  r = AcademicTowerV03.applyAction(s, cfg, 'v03-answer', 'right-balanced');
  assert.equal(r.correct, true);
  assert.equal(r.state.solved, true);
  s = r.state;
  assert.equal(AcademicTowerV03.isSolved(s, cfg), true);

  const readSolved = AcademicTowerV03.renderWorkbench(stage, cfg, s);
  assert.ok(!readSolved.includes('<mark>'));
  assert.ok(!readSolved.includes('<svg'));
  assert.ok(readSolved.includes('양보와 지속의 흐름을 표지판 없이 읽어 냈어.'));
  const finishFooter = AcademicTowerV03.footer(stage, cfg, s);
  assert.ok(finishFooter.includes('data-academic-action="finish-mvp"'));
  assert.ok(!finishFooter.includes(' disabled'));
  assert.ok(finishFooter.includes('연구 마무리'));

  // Gloss drawer still works after solving final reading task
  r = AcademicTowerV03.applyAction(s, cfg, 'v03-toggle-gloss');
  assert.equal(r.changed, true);
  assert.equal(r.state.glossOpen, true);
  assert.equal(AcademicTowerV03.isSolved(r.state, cfg), true);
});

test('normalizeState safely recovers from corrupt, null, legacy, and out-of-bounds states', () => {
  const cfg = sampleStage().academicTower;
  const fresh = AcademicTowerV03.createState(cfg);

  for (const bad of [
    null,
    undefined,
    'corrupt',
    [],
    { kind: 'meaning-links', schemaVersion: 1, taskIndex: 2, phase: 'work' },
    { kind: 'claim-revision', schemaVersion: 3, caseIndex: 1 },
    { kind: 'reading-v03', schemaVersion: 99, index: 0 }
  ]) {
    assert.deepEqual(AcademicTowerV03.normalizeState(bad, cfg), fresh);
    assert.equal(AcademicTowerV03.isValidState(bad, cfg), false);
  }

  // Out-of-bounds index/variant and invalid selection/gloss get clamped cleanly
  const repaired = AcademicTowerV03.normalizeState({
    kind: 'reading-v03',
    schemaVersion: 1,
    index: 99,
    variant: 'zongran',
    selected: 'ghost-option',
    glossOpen: true,
    activeGloss: 'missing-word',
    solved: false,
    attempted: false,
    last: null,
    done: false
  }, cfg);
  assert.equal(repaired.index, 0);
  assert.equal(repaired.variant, 2);
  assert.equal(repaired.selected, null);
  assert.equal(repaired.glossOpen, false); // variant 2 has no glosses
  assert.equal(repaired.activeGloss, null);
  assert.equal(AcademicTowerV03.isValidState(repaired, cfg), true);
});

test('validateConfig enforces structure, parity, markers, feedbackKo, no Hangul in Chinese options, and no marker leaks', () => {
  const clone = obj => JSON.parse(JSON.stringify(obj));

  // Must start with contrast-lab
  const noLab = clone(sampleStage());
  noLab.academicTower.tasks.shift();
  const r1 = AcademicTowerV03.validateConfig(noLab.academicTower, noLab);
  assert.equal(r1.ok, false);
  assert.ok(r1.errors.some(e => e.includes('contrast-lab')));

  // Must end with reading
  const noRead = clone(sampleStage());
  noRead.academicTower.tasks.pop();
  const r2 = AcademicTowerV03.validateConfig(noRead.academicTower, noRead);
  assert.equal(r2.ok, false);
  assert.ok(r2.errors.some(e => e.includes('reading')));

  // 1:1 parity between terms and contrast-lab variants
  const badParity = clone(sampleStage());
  badParity.academicTower.terms = ['固然', '雖然'];
  const r3 = AcademicTowerV03.validateConfig(badParity.academicTower, badParity);
  assert.equal(r3.ok, false);
  assert.ok(r3.errors.some(e => e.includes('match terms count')));

  // Marker missing from sentence / prefix
  const badMarker = clone(sampleStage());
  badMarker.academicTower.tasks[1].markers = ['固然', '然而'];
  const r4 = AcademicTowerV03.validateConfig(badMarker.academicTower, badMarker);
  assert.equal(r4.ok, false);
  assert.ok(r4.errors.some(e => e.includes('not found in prefix')));

  // Wrong option missing feedbackKo
  const noFb = clone(sampleStage());
  noFb.academicTower.tasks[1].options[0].feedbackKo = '';
  const r5 = AcademicTowerV03.validateConfig(noFb.academicTower, noFb);
  assert.equal(r5.ok, false);
  assert.ok(r5.errors.some(e => e.includes('feedbackKo')));

  // Wrong segment missing feedbackKo
  const noSegFb = clone(sampleStage());
  noSegFb.academicTower.tasks[2].segments[1].feedbackKo = '';
  const r6 = AcademicTowerV03.validateConfig(noSegFb.academicTower, noSegFb);
  assert.equal(r6.ok, false);
  assert.ok(r6.errors.some(e => e.includes('wrong segment missing feedbackKo')));

  // Hangul in forward-clause / reading Chinese options
  const hangulOpt = clone(sampleStage());
  hangulOpt.academicTower.tasks[3].options[0].textZh = '新路는 항상 더 좋다';
  const r7 = AcademicTowerV03.validateConfig(hangulOpt.academicTower, hangulOpt);
  assert.equal(r7.ok, false);
  assert.ok(r7.errors.some(e => e.includes('Hangul')));

  // Target marker leak in question
  const leakQ = clone(sampleStage());
  leakQ.academicTower.tasks[1].question = '固然 뒤에 자연스럽게 이어질 구절은?';
  const r8 = AcademicTowerV03.validateConfig(leakQ.academicTower, leakQ);
  assert.equal(r8.ok, false);
  assert.ok(r8.errors.some(e => e.includes('leaks target marker')));
});

test('AcademicTowerMechanic delegates reading-v03 BEFORE config.tasks without breaking meaning-links', () => {
  const ctx = vm.createContext({});
  for (const rel of ['src/flow-signs.js', 'src/academic-tower-v03-runtime.js', 'src/academic-tower-runtime.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'), ctx);
  }
  const M = ctx.AcademicTowerMechanic;
  const cfg = sampleStage().academicTower;

  let st = M.createState(cfg);
  assert.equal(st.kind, 'reading-v03');
  assert.equal(M.isValidState(cfg, st), true);
  assert.equal(M.isSolved(cfg, st), false);

  st = M.applyAction(cfg, st, { type: 'v03-next' }).state;
  assert.equal(st.index, 1);
  st = M.applyAction(cfg, st, { type: 'v03-answer', value: 'right-limit' }).state;
  assert.equal(st.solved, true);
  st = M.applyAction(cfg, st, { type: 'v03-next' }).state;
  st = M.applyAction(cfg, st, { type: 'v03-select-clause', value: 'seg-same' }).state;
  st = M.applyAction(cfg, st, { type: 'v03-check-clause' }).state;
  st = M.applyAction(cfg, st, { type: 'v03-next' }).state;
  st = M.applyAction(cfg, st, { type: 'v03-answer', value: 'right-balanced' }).state;
  assert.equal(M.isSolved(cfg, st), true);

  // Existing meaning-links config (has tasks, no reading-v03 kind) still routes to meaning-links
  const legacyMeaning = {
    kind: 'claim-revision',
    schemaVersion: 3,
    tasks: [{ id: 't1', title: 'test', sources: [{ id: 's1', text: 'A' }], slots: [{ id: 'a', label: 'A' }], answer: { a: 's1' } }]
  };
  const legacyState = M.createState(legacyMeaning);
  assert.equal(legacyState.kind, 'meaning-links');
});

test('Main-app v0.3 rooms (Floor 1 01-04 + 03d-concession, 03c-epistemic, 04b-er-progression) pass validateConfig, canon guards, and SaveData round-trip', () => {
  const ctx = vm.createContext({ console });
  for (const rel of [
    'src/content.js', 'src/workshop-content.js', 'src/workshop-late-content.js',
    'src/g7-content.js', 'src/market-content.js', 'src/market-late-content.js',
    'src/journey-content.js', 'src/g7-journey-content.js', 'src/workshop-journey-content.js',
    'src/workshop-late-journey-content.js', 'src/market-journey-content.js',
    'src/market-late-journey-content.js', 'src/continuous-region-flow.js',
    'src/chapter1-finale-content.js', 'src/first-free-quest-content.js',
    'src/north-forest-content.js', 'src/academic-tower-content.js',
    'src/academic-tower-journey-content.js', 'src/journey-progress.js',
    'src/flow-signs.js', 'src/academic-tower-v03-runtime.js',
    'src/academic-tower-runtime.js', 'src/save-data.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'), ctx, { filename: rel });
  }
  const V = ctx.AcademicTowerV03;
  const M = ctx.AcademicTowerMechanic;
  const S = ctx.SaveData;
  const v03Stages = vm.runInContext("STAGES.filter(s => s.academicTower?.kind === 'reading-v03')", ctx);
  assert.deepEqual(Array.from(v03Stages, s => s.id), [
    'academic-tower-turn-01-que',
    'academic-tower-turn-02-raner',
    'academic-tower-turn-03-expectation',
    'academic-tower-turn-04-faner',
    'academic-tower-turn-03d-concession',
    'academic-tower-turn-03c-epistemic',
    'academic-tower-turn-04b-er-progression'
  ]);
  for (const stage of v03Stages) {
    const check = V.validateConfig(stage.academicTower, stage);
    assert.equal(check.ok, true, `${stage.id} validation failed: ${check.errors.join('; ')}`);
    const raw = JSON.stringify(stage.academicTower);
    assert.doesNotMatch(raw, /這場豪雨|舊照片|拍照/, `${stage.id} must stay canon-safe`);

    let state = M.createState(stage.academicTower);
    for (let i = 0; i < stage.academicTower.tasks.length; i++) {
      const t = stage.academicTower.tasks[i];
      if (t.kind === 'forward-clause' || t.kind === 'reading') {
        state = M.applyAction(stage.academicTower, state, { type: 'v03-answer', value: t.answer }).state;
      } else if (t.kind === 'in-text-scope') {
        state = M.applyAction(stage.academicTower, state, { type: 'v03-select-clause', value: t.answer }).state;
        state = M.applyAction(stage.academicTower, state, { type: 'v03-check-clause' }).state;
      }
      if (i < stage.academicTower.tasks.length - 1) {
        state = M.applyAction(stage.academicTower, state, { type: 'v03-next' }).state;
      }
    }
    assert.equal(M.isSolved(stage.academicTower, state), true, `${stage.id} must solve cleanly`);

    const stageIndex = vm.runInContext(`STAGES.findIndex(s => s.id === '${stage.id}')`, ctx);
    const map = new Map([[S.STORAGE_KEYS.tactical, JSON.stringify({ stageIndex, state: { academicTower: state }, history: [], completed: [], selected: false, inspect: false })]]);
    const storage = { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };
    const backup = S.createBackup(storage, { createdAt: '2026-11-30T15:00:00Z', build: 'test' });
    assert.equal(S.validateBackup(backup).ok, true, `${stage.id} backup must validate`);
  }
});
