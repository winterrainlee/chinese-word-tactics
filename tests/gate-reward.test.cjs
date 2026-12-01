const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

require('../src/story-outcome-content.js');
require('../src/g7-story-outcome-content.js');
require('../src/gate-reward-story-content.js');
const S = globalThis.StoryOutcomeContent;
const base = { id: 'gate-after-convoy', beats: [{ speaker: 'driver', zh: '有你走在前面，這趟路走得安心多了。', ko: '안심' }] };

test('G7 epilogue awards the cart guide pass with a signpost mark', () => {
  const story = S.resolve(base, { stageOutcomes: { 'gate-stage-7': { viaIds: ['west-post'] } } });
  const text = story.beats.map(beat => `${beat.zh} ${beat.ko}`).join(' ');
  assert.match(text, /貨車引路牌/);
  assert.match(text, /길표지 모양/);
  assert.equal(story.beats.filter(beat => beat.zh?.includes('貨車引路牌')).length, 2);
});

test('world rewards catalog stays read-only while keepsake display is unified in the inn room', () => {
  const runtime = read('src/world-reward-runtime.js');
  const css = read('src/world-reward.css');
  const html = read('index.html');
  assert.match(runtime, /'gate-town':[\s\S]*storyId: 'gate-after-convoy'/);
  assert.match(runtime, /'workshop-town':[\s\S]*storyId: 'workshop-finale'/);
  assert.match(runtime, /nameZh: '修繕牌'/);
  assert.match(runtime, /nameKo: '공방 수리패'/);
  assert.doesNotMatch(runtime, /🪧/);
  assert.doesNotMatch(runtime, /받은 증표/);
  assert.doesNotMatch(css, /\.regionRewardBadge|\.worldRewardDetail/);
  assert.match(html, /gate-reward-story-content\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /world-reward-runtime\.js\?v=\d{8}-[^"<]+/);
  assert.match(html, /world-reward\.css\?v=\d{8}-[^"<]+/);

  const sandbox = {
    GameFlow: { progress: () => ({ seenStories: ['gate-after-convoy'] }) },
    document: { querySelectorAll: () => [], querySelector: () => null }
  };
  vm.runInNewContext(runtime, sandbox, { filename: 'world-reward-runtime.js' });
  assert.equal(sandbox.WorldRewards.earnedRewardsForRegion('gate-town').length, 1);
  assert.equal(sandbox.WorldRewards.earnedRewardsForRegion('workshop-town').length, 0);
  assert.doesNotThrow(() => sandbox.WorldRewards.syncWorldRewards());
  assert.doesNotThrow(() => sandbox.WorldRewards.syncRewardDetails());
});
