(() => {
  const $ = id => document.getElementById(id);
  const speakers = { clerk:['書記','서기'], narrator: ['旁白', '이야기'], boy: ['少年', '소년'], merchant: ['行商阿姨', '행상 아주머니'], marketkeeper: ['市集管理人', '장터지기'], innkeeper: ['客棧主人', '여관 주인'], gatekeeper: ['守門人', '길지기'], towerGatekeeper: ['學術塔守門人', '학술탑 문지기'], towerResearcher: ['水道記錄研究員', '수로 기록 연구원'], driver: ['車夫', '수레꾼'], artisan: ['工匠', '장인'], collector: ['採集人', '채집인'], resident: ['居民', '주민'], unknown: ['遠處的聲音', '멀리서 들리는 목소리'] };
  const portraits = Object.freeze({
    boy: './icons/characters/character-boy.svg',
    clerk: './icons/characters/character-clerk.svg',
    merchant: './icons/characters/character-merchant.svg',
    gatekeeper: './icons/characters/character-gatekeeper.svg',
    towerGatekeeper: './icons/characters/character-tower-gatekeeper.svg',
    towerResearcher: './icons/characters/character-tower-researcher.svg',
    artisan: './icons/characters/character-artisan.svg',
    marketkeeper: './icons/characters/character-marketkeeper.svg',
    innkeeper: './icons/characters/character-innkeeper.svg',
    driver: './icons/characters/character-driver.svg',
    collector: './icons/characters/character-collector.svg',
    resident: './icons/characters/character-resident.svg'
  });
  const backgrounds = {
    origin: 'region-origin', forest: 'subplace-north-forest',
    roadside: 'region-gate-town', gate: 'region-gate-town',
    workshop: 'region-workshop-town', market: 'region-market-town',
    inn: 'subplace-inn', 'inn-room': 'subplace-inn',
    'academic-tower': 'region-research-city',
    'council-town': 'region-council-town', 'border-village': 'region-border-village'
  };
  const sceneOverrides = {
    inn: { background: 'inn', placeZh: '客棧', placeKo: '여관', spatialStoryId: 'chapter2-council-inn-request' },
    'inn-room': { background: 'inn-room', placeZh: '房間', placeKo: '내 방' }
  };
  function resolveScene(story, beat) {
    const scene = sceneOverrides[beat.scene] || story;
    const { placeZh, placeKo } = scene;
    const background = scene.background === 'inn' && placeZh === '房間' ? 'inn-room' : scene.background;
    return Object.freeze({
      placeZh, placeKo, background,
      spatialStoryId: scene.spatialStoryId || story.id,
      backdrop: `./icons/world/regions/${backgrounds[background] || 'region-origin'}.svg`
    });
  }
  const isHan = character => /\p{Script=Han}/u.test(character);
  let session = null;
  function pronunciationEnabled() { return globalThis.SettingsRuntime?.showPronunciation?.() === true; }
  function renderChinese(element, text, storyId, ariaLabel = text) {
    const syllables = pronunciationEnabled() ? globalThis.StoryPronunciation?.readingFor?.(storyId, text) : null;
    element.dataset.pronunciation = syllables ? 'true' : 'false';
    element.setAttribute('aria-label', ariaLabel);
    if (!syllables) {
      element.textContent = text;
      return;
    }
    const fragment = document.createDocumentFragment();
    let readingIndex = 0;
    for (const character of text) {
      if (!isHan(character)) {
        fragment.append(document.createTextNode(character));
        continue;
      }
      const ruby = document.createElement('ruby');
      const base = document.createElement('rb');
      const reading = document.createElement('rt');
      const readingText = document.createElement('span');
      base.textContent = character;
      readingText.className = 'storyPronunciation';
      readingText.textContent = syllables[readingIndex++] || '';
      readingText.dataset.length = readingText.textContent.length;
      reading.setAttribute('aria-hidden', 'true');
      reading.append(readingText);
      ruby.append(base, reading);
      fragment.append(ruby);
    }
    element.replaceChildren(fragment);
  }
  function render() {
    if (!session) return;
    const { story, index, options } = session, beat = story.beats[index];
    $('storyTitle').textContent = story.titleKo;
    const scene = resolveScene(story, beat);
    const { placeZh, placeKo, background } = scene;
    renderChinese($('storyPlace'), placeZh, story.id, `${placeZh} · ${placeKo}`);
    $('storyPlace').append(document.createTextNode(` · ${placeKo}`));
    $('storyBackdrop').src = scene.backdrop;
    $('storyScene').dataset.place = background;
    // Explicit story-ID binding, not a place inferred from the backdrop artwork.
    void globalThis.WorldSpatialContext?.annotateStory?.($('storyScene'), scene.spatialStoryId);
    const portraitEl = $('storyPortrait'), portrait = portraits[beat.speaker];
    portraitEl.hidden = !portrait;
    if (portrait) {
      portraitEl.src = `${portrait}?v=20261231-r2s4`;
      portraitEl.dataset.speaker = beat.speaker;
    } else {
      portraitEl.removeAttribute('data-speaker');
    }
    const speaker = speakers[beat.speaker] || [beat.speaker];
    renderChinese($('storySpeaker'), speaker[0], story.id, speaker.join(' · '));
    renderChinese($('storyZh'), beat.zh, story.id);
    $('storyKo').textContent = beat.ko;
    $('storyKo').hidden = true;
    $('storyTranslate').textContent = '한국어 뜻 보기';
    $('storyTranslate').setAttribute('aria-expanded', 'false');
    $('storyCount').textContent = `${index + 1} / ${story.beats.length}`;
    $('storyPrev').disabled = index === 0;
    $('storyNext').textContent = index === story.beats.length - 1 ? options.endLabel : '다음';
    $('storySkip').hidden = !options.seen;
    $('storyReading').scrollTop = 0;
    options.onPosition(index);
  }
  function finish() {
    if (!session) return;
    const callback = session.options.onFinish;
    session = null;
    callback();
  }
  $('storyTranslate').onclick = () => {
    const open = $('storyKo').hidden;
    $('storyKo').hidden = !open;
    $('storyTranslate').textContent = open ? '한국어 뜻 접기' : '한국어 뜻 보기';
    $('storyTranslate').setAttribute('aria-expanded', String(open));
  };
  $('storyPrev').onclick = () => { if (session?.index > 0) { session.index--; render(); } };
  $('storyNext').onclick = () => {
    if (!session) return;
    if (session.index + 1 < session.story.beats.length) { session.index++; render(); }
    else finish();
  };
  $('storySkip').onclick = () => { if (session?.options.seen) finish(); };
  $('storyMenu').onclick = () => GameFlow.showMenu();
  globalThis.StoryRuntime = Object.freeze({
    resolveScene,
    play(story, options) {
      if (!story?.beats?.length) return false;
      session = { story, options, index: Math.min(Math.max(0, options.beat || 0), story.beats.length - 1) };
      render(); return true;
    },
    stop() { session = null; },
    refresh() { if (session) render(); }
  });
})();
