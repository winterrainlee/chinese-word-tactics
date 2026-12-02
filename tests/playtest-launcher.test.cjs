const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

function runPlaytest(search = '', realLocal = {}) {
  const realMap = new Map(Object.entries(realLocal));
  let realWrites = 0;
  let realRemoves = 0;
  const fakeLocalStorage = {
    getItem: k => (realMap.has(k) ? realMap.get(k) : null),
    setItem: (k, v) => { realWrites += 1; realMap.set(k, String(v)); },
    removeItem: k => { realRemoves += 1; realMap.delete(k); }
  };
  const ctx = {
    URLSearchParams,
    location: { search },
    localStorage: fakeLocalStorage,
    console
  };
  ctx.globalThis = ctx;
  ctx.window = ctx;
  vm.runInNewContext(read('src/playtest-runtime.js'), ctx, { filename: 'src/playtest-runtime.js' });
  return { ctx, realMap, getRealWrites: () => realWrites, getRealRemoves: () => realRemoves };
}

test('index.html loads playtest-runtime before game-storage and preserves cwt-build', () => {
  const html = read('index.html');
  assert.match(html, /<meta name="cwt-build" content="2026-11-02-inn-interaction-c-v1">/);
  const playtestIdx = html.indexOf('./src/playtest-runtime.js');
  const storageIdx = html.indexOf('./src/game-storage.js');
  assert.ok(playtestIdx > 0, 'index.html should load src/playtest-runtime.js');
  assert.ok(storageIdx > playtestIdx, 'playtest-runtime.js must load before game-storage.js');
});

test('playtest mode is a strict no-op without ?playtest query', () => {
  const { ctx, getRealWrites, getRealRemoves } = runPlaytest('', { sentinel: 'keep' });
  assert.equal(ctx.PlaytestMode.active, false);
  assert.equal(ctx.PlaytestMode.presetId, null);
  assert.equal(ctx.GameStorage, undefined);
  assert.equal(getRealWrites(), 0);
  assert.equal(getRealRemoves(), 0);
});

test('playtest mode isolates storage completely and never writes to real localStorage', () => {
  const sentinel = JSON.stringify({ completedStages: ['stage-0'] });
  const { ctx, realMap, getRealWrites, getRealRemoves } = runPlaytest(
    '?playtest=academic-tower',
    {
      'chinese-word-tactics-journey-v1': sentinel,
      'chinese-word-tactics-preferences-v1': '{"showPronunciation":true}'
    }
  );
  assert.equal(ctx.PlaytestMode.active, true);
  assert.equal(ctx.PlaytestMode.presetId, 'academic-tower');
  assert.ok(ctx.GameStorage);

  // Carries over pronunciation preference read-only.
  assert.equal(ctx.GameStorage.getItem('chinese-word-tactics-preferences-v1'), '{"showPronunciation":true}');

  // Seeded journey differs from sentinel, and writes/removes do not leak to localStorage.
  const seeded = JSON.parse(ctx.GameStorage.getItem('chinese-word-tactics-journey-v1'));
  assert.ok(seeded.completedMilestones.includes('academic-tower-entered'));
  assert.ok(seeded.completedMilestones.includes('chapter2-rain-passed'));

  ctx.GameStorage.setItem('chinese-word-tactics-journey-v1', '{"mutated":true}');
  ctx.GameStorage.removeItem('chinese-word-tactics-world-v1');
  assert.equal(getRealWrites(), 0);
  assert.equal(getRealRemoves(), 0);
  assert.equal(realMap.get('chinese-word-tactics-journey-v1'), sentinel);
});

test('every link in playtest.html targets an existing preset and all seeded stage/story IDs exist', () => {
  const { ctx } = runPlaytest('');
  const presets = ctx.PlaytestMode.presets;
  const html = read('playtest.html');
  const linkIds = [...html.matchAll(/data-playtest-link="([^"]+)"/g)].map(m => m[1]);
  assert.ok(linkIds.length >= 4, 'playtest.html should expose at least 4 chapter entries');
  for (const id of linkIds) {
    assert.ok(Object.hasOwn(presets, id), `Unknown preset in playtest.html: ${id}`);
    assert.ok(html.includes(`href="./index.html?playtest=${id}"`), `Missing href for preset ${id}`);
  }

  // Load real content bundles to validate every seeded stage and story ID.
  const bundleCtx = {
    console,
    document: { getElementById: () => null, querySelectorAll: () => [], addEventListener: () => {} },
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }
  };
  bundleCtx.globalThis = bundleCtx;
  bundleCtx.window = bundleCtx;
  const contentFiles = [
    'src/content.js', 'src/workshop-content.js', 'src/workshop-late-content.js',
    'src/g7-content.js', 'src/market-content.js', 'src/market-late-content.js',
    'src/lexicon-content.js', 'src/journey-content.js', 'src/g7-journey-content.js',
    'src/workshop-journey-content.js', 'src/workshop-late-journey-content.js',
    'src/market-journey-content.js', 'src/market-late-journey-content.js',
    'src/continuous-region-flow.js', 'src/chapter1-finale-content.js',
    'src/chapter2-rain-content.js', 'src/first-free-quest-content.js',
    'src/north-forest-content.js', 'src/academic-tower-content.js',
    'src/academic-tower-journey-content.js', 'src/chapter2-field-content.js'
  ];
  for (const file of contentFiles) {
    vm.runInNewContext(read(file), bundleCtx, { filename: file });
  }
  const stageIds = new Set(vm.runInNewContext('STAGES.map(s => s.id)', bundleCtx));
  const storyIds = new Set(Object.keys(bundleCtx.JourneyContent.STORIES));

  for (const [presetId, preset] of Object.entries(presets)) {
    for (const sid of preset.journey.completedStages) {
      assert.ok(stageIds.has(sid), `Preset ${presetId} references unknown stage: ${sid}`);
    }
    for (const stid of preset.journey.seenStories) {
      assert.ok(storyIds.has(stid), `Preset ${presetId} references unknown story: ${stid}`);
    }
    if (preset.journey.innVisited || preset.journey.completedStages.includes('market-stage-4')) {
      assert.ok(
        preset.journey.completedMilestones.includes('inn-unlocked'),
        `Preset ${presetId} must include inn-unlocked in journey.completedMilestones`
      );
      assert.ok(
        preset.world.completedMilestones.includes('inn-unlocked'),
        `Preset ${presetId} must include inn-unlocked in world.completedMilestones`
      );
    }
    if (preset.entry.startsWith('story:')) {
      const target = preset.entry.slice('story:'.length);
      assert.ok(storyIds.has(target), `Preset ${presetId} entry story missing: ${target}`);
    }
  }
});
