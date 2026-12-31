const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { contentSourcesFor } = require('../tools/content-contract-audit.cjs');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const portraits = {
  boy: 'character-boy.svg',
  clerk: 'character-clerk.svg',
  towerResearcher: 'character-tower-researcher.svg',
  towerGatekeeper: 'character-tower-gatekeeper.svg',
  collector: 'character-collector.svg',
  merchant: 'character-merchant.svg',
  gatekeeper: 'character-gatekeeper.svg',
  artisan: 'character-artisan.svg',
  marketkeeper: 'character-marketkeeper.svg',
  innkeeper: 'character-innkeeper.svg',
  driver: 'character-driver.svg',
  resident: 'character-resident.svg'
};

test('story character SVGs use the shared safe 32px visual grammar', () => {
  const files = fs.readdirSync(path.join(root, 'icons/characters')).filter(file => file.endsWith('.svg'));
  assert.deepEqual(files.sort(), Object.values(portraits).sort());
  for (const file of Object.values(portraits)) {
    const svg = read(`icons/characters/${file}`);
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">\s*<g stroke="#352e27" stroke-width="0\.95" stroke-linecap="round" stroke-linejoin="round">/);
    assert.match(svg, /<\/g>\s*<\/svg>\s*$/);
    assert.doesNotMatch(svg, /<(?!\/?(?:svg|g|path|circle|ellipse|rect|line|polygon)\b|!--)|\bstyle\s*=/i);
    assert.doesNotMatch(svg, /\bon[a-z]+\s*=|javascript:|url\(/i);
  }
});

test('every recurring story speaker and the generic resident have a portrait mapping', () => {
  const runtime = read('src/story-runtime.js');
  assert.match(runtime, /resident: \['居民', '주민'\]/);
  const table = runtime.match(/const portraits = Object\.freeze\(\{([\s\S]*?)\}\)/)[1];
  const entries = Array.from(table.matchAll(/(\w+):\s*'([^']+)'/g), match => [match[1], match[2]]);
  assert.equal(entries.length, 12);
  assert.equal(new Set(entries.map(([, file]) => file)).size, 12);
  assert.deepEqual(Object.fromEntries(entries), Object.fromEntries(
    Object.entries(portraits).map(([speaker, file]) => [speaker, `./icons/characters/${file}`])
  ));
  assert.match(runtime, /const portraitEl = \$\('storyPortrait'\), portrait = portraits\[beat\.speaker\]/);
  assert.match(runtime, /portraitEl\.hidden = !portrait/);
  assert.doesNotMatch(table, /\b(?:narrator|unknown)\b/);
});

test('both Academic Tower portraits display the same chest emblem', () => {
  const emblems = [portraits.towerResearcher, portraits.towerGatekeeper].map(file => {
    const svg = read(`icons/characters/${file}`);
    const emblem = svg.match(/<!-- Shared Academic Tower emblem -->\s*(<path[^>]+\/>\s*<path[^>]+\/>)/);
    assert.ok(emblem, file);
    return emblem[1];
  });
  assert.equal(emblems[0], emblems[1]);
});

test('gender-neutral resident asset avoids character-specific props and labels', () => {
  const resident = read('icons/characters/character-resident.svg');
  assert.match(resident, /Gender-neutral resident silhouette/);
  assert.doesNotMatch(resident, /hammer|key|ledger|spear|rein|satchel/i);
});

function loadStoryRenderer() {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) {
        elements.set(id, {
          dataset: {},
          setAttribute(name, value) { this[name] = value; },
          removeAttribute(name) { delete this[name]; },
          append(text) { this.textContent += text; }
        });
      }
      return elements.get(id);
    },
    createTextNode: text => text
  };
  const context = vm.createContext({ document });
  for (const file of [...contentSourcesFor(), 'src/story-runtime.js']) {
    vm.runInContext(read(file), context, { filename: file });
  }
  return { context, elements };
}

test('story scenes render the forest and all three room stories with matching place labels and backdrops', () => {
  const { context, elements } = loadStoryRenderer();
  const { StoryRuntime, JourneyContent: { STORIES } } = context;
  const render = (id, beat) => {
    StoryRuntime.play(STORIES[id], { beat, onPosition() {} });
    return {
      place: elements.get('storyScene').dataset.place,
      label: elements.get('storyPlace').textContent,
      backdrop: elements.get('storyBackdrop').src
    };
  };
  const inn = './icons/world/regions/subplace-inn.svg';
  const room = { place: 'inn-room', label: '房間 · 내 방', backdrop: inn };
  assert.deepEqual(render('prologue-forest-edge', 0), {
    place: 'forest', label: '森林邊 · 숲 어귀', backdrop: './icons/world/regions/subplace-north-forest.svg'
  });
  for (const id of ['chapter1-room-finale', 'chapter2-rain-opening']) {
    for (const beat of STORIES[id].beats.keys()) assert.deepEqual(render(id, beat), room);
  }
  const prep = 'chapter2-inn-departure-prep';
  const lobby = { place: 'inn', label: '客棧 · 여관', backdrop: inn };
  assert.deepEqual(Array.from(STORIES[prep].beats, (_, beat) => render(prep, beat)), [
    lobby, lobby, room, room, room
  ]);
  assert.deepEqual(Array.from(context.StoryPronunciation.readingFor(prep, '房間')), ['ㄈㄤˊ', 'ㄐㄧㄢ']);
});

test('story CSS covers all eleven resolved places', () => {
  const { context } = loadStoryRenderer();
  const { StoryRuntime, JourneyContent: { STORIES } } = context;
  const places = new Set();
  for (const story of Object.values(STORIES)) {
    for (const beat of story.beats) places.add(StoryRuntime.resolveScene(story, beat).background);
  }
  assert.equal(places.size, 11);
  const css = read('src/story.css');
  for (const place of places) {
    assert.ok(css.includes(`#storyScene[data-place="${place}"]`), `missing background for ${place}`);
  }
});

test('every displayed portrait uses the Stage 4 SVG cache version', () => {
  const { context, elements } = loadStoryRenderer();
  const { StoryRuntime, JourneyContent: { STORIES } } = context;
  const story = STORIES['chapter2-inn-departure-prep'];
  for (const [speaker, file] of Object.entries(portraits)) {
    StoryRuntime.play({ ...story, beats: [{ ...story.beats[0], speaker }] }, { onPosition() {} });
    assert.equal(elements.get('storyPortrait').src, `./icons/characters/${file}?v=20261231-r2s4`);
  }
});
