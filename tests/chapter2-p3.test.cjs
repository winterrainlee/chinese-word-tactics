'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const { contentSourcesFor } = require('../tools/content-contract-audit.cjs');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const plain = val => JSON.parse(JSON.stringify(val));

function loadP3Context() {
  const ctx = vm.createContext({ console });
  for (const rel of [
    ...contentSourcesFor(),
    'src/academic-tower-er-04a-runtime.js',
    'src/flow-signs.js',
    'src/stage-reference.js',
    'src/journey-progress.js',
    'src/save-data.js',
    'src/world-spatial-catalog.js',
    'src/world-spatial-context.js',
    'src/story-outcome-content.js'
  ]) {
    vm.runInContext(read(rel), ctx, { filename: rel });
  }
  return ctx;
}

const ctx = loadP3Context();
const P = ctx.JourneyProgress;

function baseAfterRain(overrides = {}) {
  return P.normalize({
    innVisited: true,
    heardCouncilNotice: true,
    completedStages: ['stage-5'],
    completedMilestones: ['chapter1-complete', 'chapter2-rain-passed'],
    seenStories: ['chapter1-room-finale', 'chapter2-rain-opening'],
    lastLocation: { view: 'world' },
    ...overrides
  });
}

test('STAGES appends council-stage-02-joint and border-stage-02-departure at the end without altering earlier 49 stages', () => {
  const stages = plain(vm.runInContext('STAGES', ctx));
  assert.equal(stages.length, 51);
  assert.deepEqual(
    stages.slice(-4).map(s => s.id),
    ['council-stage-01-minutes', 'border-stage-01-notice', 'council-stage-02-joint', 'border-stage-02-departure']
  );
  assert.deepEqual(stages[49].grid, ['S']);
  assert.deepEqual(stages[50].grid, ['S']);
  assert.deepEqual(stages[49].words, ['其', '此', '因此']);
  assert.deepEqual(stages[50].words, ['前者', '後者', '此外']);
});

test('council 02 requires both 01 results regardless of completion order and after rain', () => {
  const intro = P.getNode('story:chapter2-council-joint-intro');
  const stage = P.getNode('stage:council-stage-02-joint');
  const result = P.getNode('story:chapter2-council-joint-result');
  assert.ok(intro && stage && result);

  const onlyCouncil01 = baseAfterRain({
    completedStages: ['stage-5', 'council-stage-01-minutes'],
    seenStories: ['chapter1-room-finale', 'chapter2-rain-opening', 'chapter2-council-first-intro', 'chapter2-council-first-result']
  });
  const onlyBorder01 = baseAfterRain({
    completedStages: ['stage-5', 'border-stage-01-notice'],
    seenStories: ['chapter1-room-finale', 'chapter2-rain-opening', 'chapter2-border-first-intro', 'chapter2-border-first-result']
  });
  assert.equal(P.isAvailable(intro, onlyCouncil01), false);
  assert.equal(P.isAvailable(intro, onlyBorder01), false);

  const orderAB = baseAfterRain({
    completedStages: ['stage-5', 'council-stage-01-minutes', 'border-stage-01-notice'],
    seenStories: [
      'chapter1-room-finale', 'chapter2-rain-opening',
      'chapter2-council-first-intro', 'chapter2-council-first-result',
      'chapter2-border-first-intro', 'chapter2-border-first-result'
    ]
  });
  const orderBA = baseAfterRain({
    completedStages: ['stage-5', 'border-stage-01-notice', 'council-stage-01-minutes'],
    seenStories: [
      'chapter1-room-finale', 'chapter2-rain-opening',
      'chapter2-border-first-intro', 'chapter2-border-first-result',
      'chapter2-council-first-intro', 'chapter2-council-first-result'
    ]
  });
  assert.equal(P.isAvailable(intro, orderAB), true);
  assert.equal(P.isAvailable(intro, orderBA), true);
  assert.equal(P.isAvailable(stage, orderAB), false);
  assert.equal(P.isAvailable(stage, { ...orderAB, seenStories: [...orderAB.seenStories, intro.id] }), true);
  assert.equal(P.isAvailable(result, { ...orderAB, completedStages: [...orderAB.completedStages, stage.id] }), true);
});

test('inn departure prep requires council 02 result, unlocks border 02, and ends with chapter2-complete milestone', () => {
  const council1Result = P.getNode('story:chapter2-council-first-result');
  const council2Result = P.getNode('story:chapter2-council-joint-result');
  const prep = P.getNode('story:chapter2-inn-departure-prep');
  const border2Intro = P.getNode('story:chapter2-border-departure-intro');
  const border2Stage = P.getNode('stage:border-stage-02-departure');
  const border2Result = P.getNode('story:chapter2-border-departure-result');
  assert.ok(council1Result && council2Result && prep && border2Intro && border2Stage && border2Result);
  assert.equal(council1Result.continueToStoryId, 'chapter2-council-inn-report');
  assert.equal(council2Result.continueToStoryId, 'chapter2-inn-departure-prep');
  assert.equal(prep.chooseOnMap, true);
  assert.equal(prep.returnToWorldAfter, true);
  assert.equal(border2Result.milestone, 'chapter2-complete');
  assert.equal(border2Result.returnToWorldAfter, true);

  const beforeJoint = baseAfterRain({
    completedStages: ['stage-5', 'council-stage-01-minutes', 'border-stage-01-notice'],
    seenStories: ['chapter1-room-finale', 'chapter2-rain-opening', 'chapter2-council-first-result', 'chapter2-border-first-result']
  });
  assert.equal(P.isAvailable(prep, beforeJoint), false);
  assert.equal(P.isAvailable(border2Intro, beforeJoint), false);

  const afterJoint = baseAfterRain({
    completedStages: ['stage-5', 'council-stage-01-minutes', 'border-stage-01-notice', 'council-stage-02-joint'],
    seenStories: [...beforeJoint.seenStories, 'chapter2-council-joint-intro', 'chapter2-council-joint-result']
  });
  assert.equal(P.isAvailable(prep, afterJoint), true);
  assert.equal(P.isJourneyVisible(prep, afterJoint), true);
  assert.equal(P.isAvailable(border2Intro, afterJoint), false);

  const afterPrep = baseAfterRain({
    ...afterJoint,
    seenStories: [...afterJoint.seenStories, 'chapter2-inn-departure-prep']
  });
  assert.equal(P.isAvailable(border2Intro, afterPrep), true);
  assert.equal(P.isAvailable(border2Stage, afterPrep), false);
  assert.equal(P.isAvailable(border2Stage, { ...afterPrep, seenStories: [...afterPrep.seenStories, border2Intro.id] }), true);

  // Store completion awards chapter2-complete once and replay never mutates saved progress.
  const disk = new Map([[P.KEY, JSON.stringify({
    ...afterPrep,
    seenStories: [...afterPrep.seenStories, border2Intro.id],
    completedStages: [...afterPrep.completedStages, border2Stage.id]
  })]]);
  const store = P.createStore({
    getItem: k => disk.get(k) || null,
    setItem: (k, v) => disk.set(k, v)
  });
  store.complete(border2Result, 'first-play');
  const finished = store.get();
  assert.ok(finished.seenStories.includes('chapter2-border-departure-result'));
  assert.ok(finished.completedMilestones.includes('chapter2-complete'));
  const snapshot = disk.get(P.KEY);
  store.complete(border2Result, 'replay');
  store.complete(border2Stage, 'replay', { version: 2, links: ['mutated'] });
  store.locate({ view: 'tactical', nodeId: border2Stage.nodeId }, 'replay');
  assert.equal(disk.get(P.KEY), snapshot);
});

test('P3 mid-stage checkpoint, resume, backup and restore keep drafts intact', () => {
  for (const stageId of ['council-stage-02-joint', 'border-stage-02-departure']) {
    const entry = ctx.Chapter2Fields.byStage(stageId);
    assert.ok(entry && entry.number === '02');
    const disk = new Map([[P.KEY, JSON.stringify(baseAfterRain({
      seenStories: ['chapter1-room-finale', 'chapter2-rain-opening', entry.prefix + '-intro']
    }))]]);
    const storage = {
      getItem: k => disk.get(k) || null,
      setItem: (k, v) => disk.set(k, v),
      removeItem: k => disk.delete(k)
    };
    const store = P.createStore(storage);
    const draft = {
      version: 2,
      prior: false,
      step: 2,
      answers: ['compared', entry.steps[1].answer, null, null],
      viewedTabs: entry.steps[0].tabs.map(t => t.id)
    };
    assert.equal(store.checkpointField(entry, draft), true);
    store.locate({ view: 'tactical', nodeId: 'stage:' + entry.id });
    assert.equal(P.resumeNode(store.get()).id, entry.id);

    const backup = ctx.SaveData.createBackup(storage);
    assert.equal(ctx.SaveData.validateBackup(backup).ok, true);
    const disk2 = new Map();
    const storage2 = {
      getItem: k => disk2.get(k) || null,
      setItem: (k, v) => disk2.set(k, v),
      removeItem: k => disk2.delete(k)
    };
    ctx.SaveData.restoreBackup(storage2, backup);
    const restored = plain(P.createStore(storage2).get());
    assert.deepEqual(restored.fieldDrafts[entry.id], plain(draft));
    assert.equal(restored.lastLocation.nodeId, 'stage:' + entry.id);
  }
});

test('new FlowSigns SVGs, stage references (01/02), and G3 spatial bindings are wired cleanly', () => {
  for (const sign of ['yinci', 'qianzhe', 'houzhe', 'ciwai']) {
    assert.equal(ctx.FlowSigns.has(sign), true, `missing FlowSign ${sign}`);
    const full = ctx.FlowSigns.svg(sign);
    const pendingMini = ctx.FlowSigns.svg(sign, { pending: true, mini: true });
    assert.match(full, /^<svg\b[^>]*viewBox="0 0 320 104"[^>]*role="img"[^>]*aria-label="[^"]+"/);
    assert.match(pendingMini, /fs-mini fs-pending/);
  }

  assert.equal(ctx.JourneyStageReference.get('council-stage-01-minutes').number, '01');
  assert.equal(ctx.JourneyStageReference.get('council-stage-02-joint').number, '02');
  assert.equal(ctx.JourneyStageReference.get('council-stage-02-joint').groupTotal, 2);
  assert.equal(ctx.JourneyStageReference.get('border-stage-01-notice').number, '01');
  assert.equal(ctx.JourneyStageReference.get('border-stage-02-departure').number, '02');
  assert.equal(ctx.JourneyStageReference.get('border-stage-02-departure').groupTotal, 2);

  const bindings = ctx.WorldSpatialContext.storyBindings;
  assert.equal(bindings['chapter2-council-joint-intro'], 'council-town');
  assert.equal(bindings['chapter2-council-joint-result'], 'council-town');
  assert.equal(bindings['chapter2-inn-departure-prep'], 'inn');
  assert.equal(bindings['chapter2-border-departure-intro'], 'border-village');
  assert.equal(bindings['chapter2-border-departure-result'], 'border-village');
});

test('council inn report is visible in journey after rain and reflects prior border-01 notice check', () => {
  const reportNode = P.getNode('story:chapter2-council-inn-report');
  assert.ok(reportNode);
  assert.equal(reportNode.hiddenFromJourney, false);
  assert.equal(reportNode.revealAfterRain, true);
  const preRain = P.normalize({ completedMilestones: ['chapter1-complete'], seenStories: ['chapter1-room-finale'] });
  assert.equal(P.isJourneyVisible(reportNode, preRain), false);
  assert.equal(P.isJourneyVisible(reportNode, baseAfterRain()), true);

  const baseStory = ctx.JourneyContent.STORIES['chapter2-council-inn-report'];
  const withoutBorder = ctx.StoryOutcomeContent.resolve(baseStory, baseAfterRain());
  assert.equal(withoutBorder.beats.length, 3);
  assert.doesNotMatch(withoutBorder.beats.map(b => b.zh).join(' '), /邊境村/);

  const withBorder = ctx.StoryOutcomeContent.resolve(baseStory, baseAfterRain({
    completedStages: ['stage-5', 'border-stage-01-notice']
  }));
  assert.equal(withBorder.beats.length, 3);
  assert.match(withBorder.beats.map(b => b.zh).join(' '), /邊境村.*公告/);
  assert.match(withBorder.beats.map(b => b.zh).join(' '), /暫時限制重載貨車/);
});

test('council 02 joint intro connects Academic Tower 04A only when 04A is completed, with zero spoiler otherwise', () => {
  const baseStory = ctx.JourneyContent.STORIES['chapter2-council-joint-intro'];
  const without04A = ctx.StoryOutcomeContent.resolve(baseStory, baseAfterRain());
  assert.equal(without04A.beats.length, 7);
  assert.doesNotMatch(without04A.beats.map(b => b.zh).join(' '), /學術塔|分支水路|原圖/);

  const with04A = ctx.StoryOutcomeContent.resolve(baseStory, baseAfterRain({
    completedStages: ['stage-5', 'academic-tower-turn-04a-er-family']
  }));
  assert.equal(with04A.beats.length, 9);
  assert.match(with04A.beats.map(b => b.zh).join(' '), /學術塔.*研究員.*分支水路/);
  assert.match(with04A.beats.map(b => b.zh).join(' '), /管理人員/);
});

test('journey guidance adapts cleanly for Chapter 2 in-progress and Chapter 2 complete', () => {
  const jCtx = vm.createContext({
    console,
    document: { getElementById: () => null, querySelectorAll: () => [] },
    JourneyProgress: P,
    JourneyStageReference: ctx.JourneyStageReference
  });
  vm.runInContext(read('src/journey-runtime.js'), jCtx, { filename: 'src/journey-runtime.js' });
  const guidance = jCtx.JourneyRuntime.guidanceFor;

  const ch2Active = guidance(baseAfterRain(), { kind: 'world' }, null);
  assert.match(ch2Active, /2장/);
  assert.match(ch2Active, /회의소|끝마을/);

  const ch2Done = guidance(baseAfterRain({
    completedMilestones: ['chapter1-complete', 'chapter2-rain-passed', 'chapter2-complete']
  }), { kind: 'world' }, null);
  assert.match(ch2Done, /2장의 이야기를 모두 마쳤어/);
});
