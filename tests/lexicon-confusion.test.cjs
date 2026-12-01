'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadAtlas() {
  const ctx = vm.createContext({});
  for (const rel of ['src/flow-signs.js', 'src/lexicon-confusion-content.js', 'src/reader-content.js', 'src/reader-matcher.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'), ctx);
  }
  return ctx;
}

test('FlowSigns covers every sign and glyphSign in LexiconConfusion with accessible SVG', () => {
  const { FlowSigns, LexiconConfusion } = loadAtlas();
  assert.ok(FlowSigns && LexiconConfusion);
  assert.ok(LexiconConfusion.SETS.length >= 8);

  const ids = new Set();
  for (const set of LexiconConfusion.SETS) {
    assert.ok(!ids.has(set.id), `duplicate set id: ${set.id}`);
    ids.add(set.id);
    assert.ok(FlowSigns.has(set.glyphSign), `missing glyphSign: ${set.glyphSign}`);
    const miniSvg = FlowSigns.svg(set.glyphSign, { mini: true });
    assert.match(miniSvg, /^<svg\b[^>]*role="img"[^>]*aria-label="[^"]+"/);

    assert.ok(set.items.length >= 3, `${set.id} should compare at least 3 items`);
    for (const item of set.items) {
      assert.ok(FlowSigns.has(item.sign), `missing item sign: ${item.sign} for ${item.word}`);
      const svg = FlowSigns.svg(item.sign);
      assert.match(svg, /^<svg\b[^>]*role="img"[^>]*aria-label="[^"]+"/);
      assert.ok(item.exampleZh.includes(item.word), `${set.id}/${item.word} example must include target word`);
      assert.ok(item.pron && item.meaningKo && item.axisKo && item.imageKo && item.exampleKo, `${set.id}/${item.word} missing fields`);
    }

    assert.ok(Array.isArray(set.pairs) && set.pairs.length >= 2, `${set.id} should include contrast pairs`);
    if (set.aliases) {
      const itemWords = new Set(set.items.map(i => i.word));
      for (const [alias, target] of Object.entries(set.aliases)) {
        assert.ok(itemWords.has(target), `${set.id} alias ${alias} targets missing word ${target}`);
      }
    }
  }
});

test('CHARACTER_INDEX entries all resolve cleanly through findPrimaryMatch', () => {
  const { LexiconConfusion } = loadAtlas();
  assert.ok(LexiconConfusion.CHARACTER_INDEX.length >= 3);
  for (const entry of LexiconConfusion.CHARACTER_INDEX) {
    for (const group of entry.groups) {
      for (const word of group.words) {
        const match = LexiconConfusion.findPrimaryMatch(word);
        assert.ok(match, `CHARACTER_INDEX word not found: ${word}`);
        const set = LexiconConfusion.setById(match.setId);
        assert.ok(set && set.items.some(i => i.word === match.word), `broken set target for ${word}`);
      }
    }
  }
});

test('ReaderMatcher detected discourse markers resolve into LexiconConfusion comparisons', () => {
  const { ReaderMatcher, LexiconConfusion } = loadAtlas();
  const sample = '這項方案雖然成本較高，然而長期效益明顯；此外，若未提前公告，否則現場仍會混亂。其中最關鍵的是交接程序。';
  const spans = ReaderMatcher.detect(sample);
  const forms = [...new Set(spans.map(s => sample.slice(s.start, s.end)))];
  assert.deepEqual(forms, ['雖然', '然而', '此外', '否則', '其中']);
  for (const form of forms) {
    const match = LexiconConfusion.findPrimaryMatch(form);
    assert.ok(match, `expected confusion match for Reader marker: ${form}`);
  }
});

test('every practiceStages entry maps to a real main STAGES id and valid item words', () => {
  const ctx = vm.createContext({});
  for (const rel of [
    'src/content.js',
    'src/workshop-content.js',
    'src/workshop-late-content.js',
    'src/g7-content.js',
    'src/market-content.js',
    'src/market-late-content.js',
    'src/journey-content.js',
    'src/g7-journey-content.js',
    'src/workshop-journey-content.js',
    'src/workshop-late-journey-content.js',
    'src/market-journey-content.js',
    'src/market-late-journey-content.js',
    'src/continuous-region-flow.js',
    'src/chapter1-finale-content.js',
    'src/chapter2-rain-content.js',
    'src/first-free-quest-content.js',
    'src/north-forest-content.js',
    'src/academic-tower-content.js',
    'src/chapter2-field-content.js',
    'src/lexicon-confusion-content.js'
  ]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', rel), 'utf8'), ctx);
  }
  const stageIds = new Set(vm.runInContext('STAGES.map(s => s.id)', ctx));
  const towerCodeById = new Map(
    vm.runInContext('AcademicTowerContent.bundle.rooms.map(r => [r.id, r.floorCode])', ctx)
  );
  for (const set of ctx.LexiconConfusion.SETS) {
    assert.ok(Array.isArray(set.practiceStages) && set.practiceStages.length >= 1, `${set.id} must declare practiceStages`);
    const itemWords = new Set(set.items.map(i => i.word));
    for (const ps of set.practiceStages) {
      assert.ok(stageIds.has(ps.stageId), `${set.id} references unknown stageId: ${ps.stageId}`);
      assert.ok(ps.labelKo && Array.isArray(ps.words) && ps.words.length >= 1, `${set.id}/${ps.stageId} invalid practiceStage`);
      if (towerCodeById.has(ps.stageId)) {
        const expectedCode = towerCodeById.get(ps.stageId);
        assert.ok(
          ps.labelKo.startsWith(`학술탑 ${expectedCode} · `),
          `${set.id}/${ps.stageId} labelKo "${ps.labelKo}" must start with "학술탑 ${expectedCode} · "`
        );
        assert.doesNotMatch(ps.labelKo, /03A|03B|04A|3-3|3-4/);
      }
      for (const w of ps.words) {
        assert.ok(itemWords.has(w), `${set.id}/${ps.stageId} word not in set.items: ${w}`);
      }
    }
  }
});
