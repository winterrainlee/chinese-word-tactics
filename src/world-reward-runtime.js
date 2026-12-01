/* Keepsake tokens (○○패) are displayed exclusively in the boy's inn room (src/inn-keepsakes-runtime.js).
 * Keep a minimal read-only WorldRewards catalog API for backwards compatibility without adding map or sheet clutter. */
(() => {
  const REWARDS = Object.freeze({
    'gate-town': Object.freeze({
      storyId: 'gate-after-convoy',
      nameZh: '貨車引路牌',
      nameKo: '짐수레 길잡이패'
    }),
    'workshop-town': Object.freeze({
      storyId: 'workshop-finale',
      nameZh: '修繕牌',
      nameKo: '공방 수리패'
    })
  });

  const progress = () => globalThis.GameFlow?.progress?.() || {};
  const hasReward = (reward, progressValue = progress()) =>
    Boolean(reward) && Array.isArray(progressValue?.seenStories) && progressValue.seenStories.includes(reward.storyId);
  const earnedRewardsForRegion = (regionId, progressValue = progress()) => {
    const reward = REWARDS[regionId];
    return reward && hasReward(reward, progressValue) ? [{ regionId, ...reward }] : [];
  };

  function syncWorldRewards() {
    document.querySelectorAll('#worldRegions .regionRewardBadge').forEach(el => el.remove());
    document.querySelectorAll('#worldRegions .regionCard.has-region-reward').forEach(card => {
      card.classList.remove('has-region-reward');
    });
  }

  function syncRewardDetails() {
    document.querySelector('#sheet .worldRewardDetail')?.remove();
  }

  globalThis.WorldRewards = Object.freeze({ REWARDS, hasReward, earnedRewardsForRegion, syncWorldRewards, syncRewardDetails });
})();
