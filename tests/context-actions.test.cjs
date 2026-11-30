const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../src/interaction-runtime.js');
const C = globalThis.ContextActionLogic;
const index = fs.readFileSync(path.resolve(__dirname, '..', 'index.html'), 'utf8');
const app = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'app.js'), 'utf8');
const styles = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'styles.css'), 'utf8');
const interactionRuntime = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'interaction-runtime.js'), 'utf8');

const stage = {
  grid: ['...', '.CO', '...'],
  contextActions: [
    { target: 'C', label: '수레 살펴보기', action: 'inspect-cart' },
    { target: 'O', label: '돌 살펴보기', action: 'inspect-rock', unless: 'obstacleIdentified' },
    { target: 'O', label: '돌 치우기', action: 'clear-rock', priority: 100, requires: 'obstacleIdentified', unless: 'obstacleCleared' }
  ]
};

test('context action requires orthogonal adjacency', () => {
  assert.equal(C.primaryActionForPosition(stage, [1, 1], { hero: [2, 1] }).action, 'inspect-cart');
  assert.equal(C.primaryActionForPosition(stage, [1, 2], { hero: [2, 1] }), null);
});

test('requires and unless swap an investigation action without stage-specific code', () => {
  const hero = [2, 2];
  assert.equal(C.primaryActionForPosition(stage, [1, 2], { hero, obstacleIdentified: false }).action, 'inspect-rock');
  assert.equal(C.primaryActionForPosition(stage, [1, 2], { hero, obstacleIdentified: true }).action, 'clear-rock');
  assert.equal(C.primaryActionForPosition(stage, [1, 2], { hero, obstacleIdentified: true, obstacleCleared: true }), null);
});

test('multiple requirements are all respected', () => {
  const s = { a: true, b: false };
  assert.equal(C.enabled({ requires: ['a', 'b'] }, s), false);
  s.b = true;
  assert.equal(C.enabled({ requires: ['a', 'b'] }, s), true);
});

test('higher-priority decisive action suppresses nearby lower-priority inspections', () => {
  const candidates = [
    { pos: [2, 2], action: { label: '짐상자 살펴보기' } },
    { pos: [1, 1], action: { label: '돌 치우기', priority: 100 } }
  ];
  const result = C.highestPriorityActions(candidates);
  assert.equal(result.length, 1);
  assert.equal(result[0].action.label, '돌 치우기');
});

test('equal-priority actions remain together so the player can choose', () => {
  const candidates = [
    { pos: [1, 0], action: { label: '왼쪽 살펴보기' } },
    { pos: [1, 2], action: { label: '오른쪽 살펴보기' } }
  ];
  assert.equal(C.highestPriorityActions(candidates).length, 2);
  assert.deepEqual(C.actionControlState(candidates), {
    hidden: false,
    disabled: false,
    label: '살펴볼 대상 선택'
  });
});

test('the contextual action control is disabled only when there is no target', () => {
  assert.deepEqual(C.actionControlState([]), { hidden: true, disabled: true, label: '살펴보기' });
  assert.deepEqual(C.actionControlState([{ action: { label: '돌 살펴보기' } }]), {
    hidden: false,
    disabled: false,
    label: '돌 살펴보기'
  });
});

test('useful information targets can be tapped directly without a global inspect mode', () => {
  const wolfStage = { grid: ['.W.'], wolf: { cycle: [[0, 1], [0, 2]] } };
  assert.equal(C.isDirectInformationTarget(wolfStage, [0, 1], { hero: [0, 0], phase: 0 }), true);

  const rangeStage = { grid: ['BP.'], rangeSource: { source: 'B', pointChar: 'P' } };
  assert.equal(C.isDirectInformationTarget(rangeStage, [0, 0], { hero: [0, 2] }), true);
  assert.equal(C.isDirectInformationTarget(rangeStage, [0, 1], { hero: [0, 2] }), false, 'an adjacent passable marker remains a movement target');
  assert.equal(C.isDirectInformationTarget(rangeStage, [0, 1], { hero: [0, 3] }), true);
});

test('ordinary floor and walls never become direct information targets', () => {
  const plain = { grid: ['.#.'] };
  assert.equal(C.isDirectInformationTarget(plain, [0, 0], { hero: [0, 2] }), false);
  assert.equal(C.isDirectInformationTarget(plain, [0, 1], { hero: [0, 2] }), false);
  assert.equal(C.isDirectInformationTarget(plain, [0, 0]), false);
});

test('the shared tactical runtime has no global inspect-mode toggle or mode prompt', () => {
  const sharedRuntime = `${app}\n${interactionRuntime}`;
  assert.doesNotMatch(sharedRuntime, /inspect\s*=\s*!inspect/);
  assert.doesNotMatch(sharedRuntime, /살펴보기 모드|살펴볼 대상을 눌러봐|이동으로/);
  assert.match(interactionRuntime, /button\.hidden = control\.hidden/);
  assert.match(interactionRuntime, /openActionChooser/);
});

test('wolf inspection states the movement rule without revealing the next action', () => {
  assert.match(app, /늑대는 행동할 때마다 순찰 경로를 따라 한 칸 움직여/);
  assert.doesNotMatch(app, /다음 행동:|여기서 기다림/);
});

test('an adjacent thorn remains a rejected move while a distant thorn can be read', () => {
  const hazard = { grid: ['X..'] };
  assert.equal(C.isDirectInformationTarget(hazard, [0, 0], { hero: [0, 1] }), false);
  assert.equal(C.isDirectInformationTarget(hazard, [0, 0], { hero: [0, 2] }), true);
});

test('controlsColumnLayout keeps fixed right-pinned undo slot on contextual stages', () => {
  assert.deepEqual(C.controlsColumnLayout({ hasWait: false, hasContextStage: true, actionCount: 0 }), {
    columns: 2,
    gridTemplateColumns: 'repeat(2,1fr)',
    pinUndoRight: true
  });
  assert.deepEqual(C.controlsColumnLayout({ hasWait: false, hasContextStage: true, actionCount: 1 }), {
    columns: 2,
    gridTemplateColumns: 'repeat(2,1fr)',
    pinUndoRight: true
  });
  assert.deepEqual(C.controlsColumnLayout({ hasWait: true, hasContextStage: true, actionCount: 0 }), {
    columns: 3,
    gridTemplateColumns: 'repeat(3,1fr)',
    pinUndoRight: true
  });
  assert.deepEqual(C.controlsColumnLayout({ hasWait: false, hasContextStage: false, actionCount: 0 }), {
    columns: 1,
    gridTemplateColumns: 'repeat(1,1fr)',
    pinUndoRight: false
  });
  assert.deepEqual(C.controlsColumnLayout({ hasWait: true, hasContextStage: false, actionCount: 0 }), {
    columns: 2,
    gridTemplateColumns: 'repeat(2,1fr)',
    pinUndoRight: false
  });
  assert.match(styles, /\.controls\.controls-fixed-slots #undoBtn\{grid-column:-2 \/ -1\}/);
});

test('shouldRunDirectTap executes single non-passable target but keeps passable tiles walkable', () => {
  const single = [{ pos: [1, 2], action: { label: '문 살펴보기' } }];
  assert.equal(C.shouldRunDirectTap(single, [1, 2], false), single[0]);
  assert.equal(C.shouldRunDirectTap(single, [1, 2], true), null);
  assert.equal(C.shouldRunDirectTap(single, [2, 2], false), null);

  const multiple = [
    { pos: [1, 0], action: { label: '왼쪽 살펴보기' } },
    { pos: [1, 2], action: { label: '오른쪽 살펴보기' } }
  ];
  assert.equal(C.shouldRunDirectTap(multiple, [1, 2], true), multiple[1]);
  assert.equal(C.shouldRunDirectTap(multiple, [1, 0], false), multiple[0]);
});

test('changed direct-inspection runtimes use a shared cache version', () => {
  assert.match(index, /app\.js\?v=20261102-innc1/);
  assert.match(index, /first-free-quest-runtime\.js\?v=20260922-goalcopy1/);
  assert.match(index, /range-runtime\.js\?v=20260914-directinspect1/);
  assert.match(index, /follower-chain-runtime\.js\?v=20260922-regionlayout1/);
  assert.match(index, /market-runtime\.js\?v=20260922-emptyaction1/);
  assert.match(index, /interaction-runtime\.js\?v=20261130-ch1ux1/);
  assert.match(index, /follower-runtime\.js\?v=20260920-northforestux2/);
  assert.match(index, /first-free-quest-content\.js\?v=20260915-quests1/);
});
