/* Regional comparison-first word book + progress-aware cross-cutting confusion atlas.
   The tactical word sheet remains the fast in-stage reference. */
(() => {
  const C = globalThis.LexiconContent;
  if (!C || typeof WORDS === 'undefined' || typeof STAGES === 'undefined') return;

  const KEY = 'chinese-word-tactics-lexicon-v1';
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const regionById = id => C.REGIONS.find(region => region.id === id) || null;
  const chapterById = id => C.CHAPTERS.find(chapter => chapter.id === id) || null;
  const groupById = id => C.GROUPS.find(group => group.id === id) || null;
  const confusionApi = () => globalThis.LexiconConfusion || null;

  const highlightTarget = (text, target) => {
    const str = String(text ?? '');
    const word = String(target ?? '');
    if (!word) return esc(str);
    let out = '', at = 0;
    while (at < str.length) {
      const idx = str.indexOf(word, at);
      if (idx < 0) { out += esc(str.slice(at)); break; }
      out += esc(str.slice(at, idx)) + '<mark>' + esc(word) + '</mark>';
      at = idx + word.length;
    }
    return out;
  };

  const buildAppearanceIndex = () => {
    const byWord = new Map(), orderedWords = [];
    STAGES.forEach((stage, stageOrder) => {
      const regionId = C.stageRegionId(stage.id);
      const region = regionById(regionId);
      const chapterId = region?.chapterId || null;
      (Array.isArray(stage.words) ? stage.words : []).forEach(word => {
        if (!byWord.has(word)) { byWord.set(word, []); orderedWords.push(word); }
        byWord.get(word).push({
          word, stageId: stage.id, stageOrder, stageTitle: stage.subtitle || stage.title || stage.id,
          regionId, chapterId
        });
      });
    });
    return { byWord, orderedWords };
  };

  const APPEARANCES = buildAppearanceIndex();

  const emptyStore = () => ({ discovered: [], visitedStages: [], lastChapterId: null, lastRegionId: null });
  function readStore() {
    try {
      const raw = JSON.parse((globalThis.GameStorage || localStorage).getItem(KEY) || 'null');
      if (!raw) return emptyStore();
      return {
        discovered: Array.isArray(raw.discovered) ? raw.discovered.filter(word => typeof word === 'string' && WORDS[word]) : [],
        visitedStages: Array.isArray(raw.visitedStages) ? raw.visitedStages.filter(id => typeof id === 'string' && STAGES.some(stage => stage.id === id)) : [],
        lastChapterId: chapterById(raw.lastChapterId) ? raw.lastChapterId : null,
        lastRegionId: regionById(raw.lastRegionId) ? raw.lastRegionId : null
      };
    } catch {
      return emptyStore();
    }
  }

  let store = readStore();
  let discovered = new Set(store.discovered);
  let visitedStages = new Set(store.visitedStages);
  let state = {
    view: 'home', chapterId: null, regionId: null, groupId: null, word: null, query: '',
    confusionSetId: null, confusionWord: null, showAllConfusion: false
  };
  let history = [];
  let returnContext = null;
  let mounted = false;

  function focusToken(element = document.activeElement) {
    if (!element || !$('wordsView')?.contains(element)) return null;
    if (element.id) return { kind: 'id', value: element.id };
    for (const key of ['lexiconWord', 'lexiconRegion', 'lexiconGroup', 'lexiconAll', 'lexiconConfSet', 'lexiconConfWord', 'lexiconMode', 'lexiconConfToggle', 'lexiconPracticeStage']) {
      const owner = element.closest?.(`[data-${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}]`);
      if (!owner) continue;
      const peers = [...document.querySelectorAll(`[data-${key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}]`)]
        .filter(item => item.dataset[key] === owner.dataset[key]);
      return { kind: 'data', key, value: owner.dataset[key], index: Math.max(0, peers.indexOf(owner)) };
    }
    return null;
  }

  function capturePosition() {
    return { state: { ...state }, scrollY: window.scrollY, focus: focusToken() };
  }

  function restorePosition(context) {
    requestAnimationFrame(() => {
      let target = null;
      if (context?.focus?.kind === 'id') target = document.getElementById(context.focus.value);
      if (context?.focus?.kind === 'data') {
        const matches = [...document.querySelectorAll(`[data-${context.focus.key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}]`)]
          .filter(item => item.dataset[context.focus.key] === context.focus.value);
        target = matches[context.focus.index || 0] || matches[0] || null;
      }
      target?.focus?.({ preventScroll: true });
      window.scrollTo({ top: Number.isFinite(context?.scrollY) ? context.scrollY : 0, left: 0, behavior: 'auto' });
    });
  }

  function storageWarning() {
    const notice = $('flowNotice');
    if (!notice) return;
    notice.hidden = false;
    notice.textContent = '단어 발견 기록을 저장하지 못했어. 이 탭에서는 계속 볼 수 있지만, 새로고침하면 최근 발견 기록을 잃을 수 있어.';
  }

  function saveStore() {
    store.discovered = [...discovered];
    store.visitedStages = [...visitedStages];
    try { (globalThis.GameStorage || localStorage).setItem(KEY, JSON.stringify(store)); }
    catch { storageWarning(); }
  }

  function visitStage(stageId, options = {}) {
    const stage = STAGES.find(item => item.id === stageId);
    if (!stage) return false;
    let changed = false;
    if (!visitedStages.has(stageId)) { visitedStages.add(stageId); changed = true; }
    // 04A reveals expressions as the player reaches each task.
    const encounterWords = stageId === globalThis.AcademicTowerEr04A?.STAGE_ID
      ? (Array.isArray(options.words) ? options.words.filter(word=>stage.words.includes(word)) : [])
      : (Array.isArray(stage.words) ? stage.words : []);
    encounterWords.forEach(word => {
      if (WORDS[word] && !discovered.has(word)) { discovered.add(word); changed = true; }
    });
    const regionId = C.stageRegionId(stageId), region = regionById(regionId);
    if (options.trackLast !== false && region) {
      if (store.lastRegionId !== region.id || store.lastChapterId !== region.chapterId) changed = true;
      store.lastRegionId = region.id;
      store.lastChapterId = region.chapterId;
    }
    if (changed && options.persist !== false) saveStore();
    if (changed && options.render !== false && $('wordsView') && !$('wordsView').hidden) render();
    return changed;
  }

  function syncProgress(progress) {
    let changed = false;
    const completed = Array.isArray(progress?.completedStages) ? progress.completedStages : [];
    completed.forEach(stageId => {
      const words = stageId === globalThis.AcademicTowerEr04A?.STAGE_ID
        ? STAGES.find(stage=>stage.id===stageId)?.words || [] : undefined;
      if (visitStage(stageId, { words, trackLast: false, persist: false, render: false })) changed = true;
    });
    const nodeId = progress?.lastLocation?.nodeId;
    if (progress?.lastLocation?.view === 'tactical' && typeof nodeId === 'string' && nodeId.startsWith('stage:')) {
      const stageId=nodeId.slice(6);
      const words=stageId===globalThis.AcademicTowerEr04A?.STAGE_ID
        ? globalThis.AcademicTowerEr04A?.revealedWords?.(progress?.sideResearchProgress?.[stageId]) || []
        : undefined;
      if (visitStage(stageId, { words, trackLast: true, persist: false, render: false })) changed = true;
    }
    if (changed) saveStore();
  }

  const isDiscovered = word => discovered.has(word);
  const appearancesFor = word => APPEARANCES.byWord.get(word) || [];
  const encounteredAppearances = word => appearancesFor(word).filter(item => visitedStages.has(item.stageId));
  const regionWords = regionId => APPEARANCES.orderedWords.filter(word => appearancesFor(word).some(item => item.regionId === regionId));
  const chapterWords = chapterId => APPEARANCES.orderedWords.filter(word => appearancesFor(word).some(item => item.chapterId === chapterId));
  const discoveredRegionWords = regionId => regionWords(regionId).filter(isDiscovered);
  const discoveredChapterWords = chapterId => chapterWords(chapterId).filter(isDiscovered);

  function initialChapter() {
    if (chapterById(store.lastChapterId)) return store.lastChapterId;
    const lastVisited = [...visitedStages].reverse().map(id => C.stageRegionId(id)).find(Boolean);
    const region = regionById(lastVisited);
    return region?.chapterId || C.CHAPTERS[0]?.id || null;
  }

  function visibleGroupWords(group) { return group.words.filter(isDiscovered); }
  function visibleRelated(group) { return (group.related || []).filter(isDiscovered); }
  function groupIsComplete(group) { return group.words.every(isDiscovered); }

  function setProgress(set) {
    const seenWords = set.items.filter(item => isDiscovered(item.word)).map(item => item.word);
    return {
      seenCount: seenWords.length,
      totalCount: set.items.length,
      isEncountered: seenWords.length > 0
    };
  }

  function introStoryForStage(stageId) {
    const stage = STAGES.find(item => item.id === stageId);
    if (stage?.academicTower?.introStory) return stage.academicTower.introStory;
    const towerRoom = globalThis.AcademicTowerContent?.bundle?.rooms?.find(room => room.id === stageId);
    if (towerRoom?.introStoryId) return towerRoom.introStoryId;
    if (stageId === 'academic-tower-turn-03a-ran-family') return 'academic-tower-ran-intro';
    const field = globalThis.Chapter2Fields?.byStage?.(stageId);
    if (field) return field.prefix + '-intro';
    return null;
  }

  function resolvePracticeAction(set, activeWord) {
    const stages = Array.isArray(set?.practiceStages) ? set.practiceStages : [];
    if (!stages.length || !globalThis.JourneyProgress || !globalThis.GameFlow) return null;
    const progress = globalThis.GameFlow.progress?.();
    if (!progress) return null;
    const P = globalThis.JourneyProgress;

    const candidates = stages.map(entry => {
      const completed = Array.isArray(progress.completedStages) && progress.completedStages.includes(entry.stageId);
      const stageNode = P.getNode(`stage:${entry.stageId}`);
      const stageAvailable = Boolean(stageNode && P.isAvailable(stageNode, progress));
      const introId = introStoryForStage(entry.stageId);
      const introNode = introId ? P.getNode(`story:${introId}`) : null;
      const introAvailable = Boolean(introNode && P.isAvailable(introNode, progress));
      if (!completed && !stageAvailable && !introAvailable) return null;
      return {
        stageId: entry.stageId,
        labelKo: entry.labelKo,
        matchesWord: Array.isArray(entry.words) && entry.words.includes(activeWord),
        mode: completed ? 'replay' : 'first-play',
        needsIntro: !completed && !stageAvailable && introAvailable,
        introId: !completed && !stageAvailable && introAvailable ? introId : null,
        actionLabel: completed ? '다시 연습하기' : '연습하러 가기'
      };
    }).filter(Boolean);

    if (!candidates.length) return null;
    return candidates.find(item => item.matchesWord) || candidates[0];
  }

  function launchPractice(stageId, mode, introId) {
    if (!globalThis.GameFlow) return false;
    const practiceReturn = { viewId: 'wordsView', scrollY: window.scrollY };
    if (mode === 'replay') {
      return GameFlow.playStage(stageId, { mode: 'replay', skipStageIntro: true, returnContext: practiceReturn });
    }
    if (introId) {
      const opts = stageId.startsWith('academic-tower-')
        ? { stageAfterStory: stageId, returnContext: practiceReturn }
        : { returnContext: practiceReturn };
      return GameFlow.playStory(introId, opts);
    }
    return GameFlow.playStage(stageId, { mode: 'first-play', returnContext: practiceReturn });
  }

  function wordButton(word, compact = false) {
    const detail = WORDS[word], meta = C.WORD_META[word] || {};
    return `<button class="${compact ? 'lexiconWordRow' : 'lexiconCompareWord'}" data-lexicon-word="${esc(word)}">
      <span class="lexiconWordZh" lang="zh-Hant">${esc(word)}</span>
      <span class="lexiconZhuyin">${esc(detail.p || '')}</span>
      <span class="lexiconMeaning">${esc(detail.k || '')}</span>
      ${compact ? '' : `<span class="lexiconExample" lang="zh-Hant">${esc(detail.ex || '')}</span>${meta.exampleKo ? `<span class="lexiconExampleKo">${esc(meta.exampleKo)}</span>` : ''}`}
    </button>`;
  }

  function setHeader(title, kicker) {
    $('wordsTitle').textContent = title;
    $('wordsKicker').textContent = kicker || '';
    $('wordsSearchBtn').hidden = state.view === 'search';
    $('wordsChapterBar').hidden = state.view !== 'home';
    const modeBar = $('wordsModeBar');
    if (modeBar) {
      const showMode = Boolean(confusionApi()) && (state.view === 'home' || state.view === 'confusion-home');
      modeBar.hidden = !showMode;
      modeBar.querySelectorAll('[data-lexicon-mode]').forEach(btn => {
        const active = (btn.dataset.lexiconMode === 'confusion') === (state.view === 'confusion-home');
        btn.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function renderChapterSelect() {
    const select = $('wordsChapterSelect');
    if (!select) return;
    select.innerHTML = C.CHAPTERS.map(chapter => `<option value="${esc(chapter.id)}"${chapter.id === state.chapterId ? ' selected' : ''}>${esc(chapter.titleKo)}</option>`).join('');
  }

  function renderHome() {
    const chapter = chapterById(state.chapterId) || C.CHAPTERS[0];
    state.chapterId = chapter?.id || null;
    setHeader('단어장', '게임에서 만난 말을 다시 연결하기');
    renderChapterSelect();
    const regions = (chapter?.regions || []).map(regionById).filter(Boolean);
    const cards = regions.map(region => {
      const all = regionWords(region.id), seen = all.filter(isDiscovered);
      return `<button class="lexiconRegionCard" data-lexicon-region="${esc(region.id)}">
        <span class="lexiconRegionNames"><strong>${esc(region.nameKo)}</strong><small lang="zh-Hant">${esc(region.nameZh)}</small></span>
        <span class="lexiconRegionAxis">${esc(region.axisKo)}</span>
        <span class="lexiconProgress">발견 ${seen.length} / ${all.length}</span>
      </button>`;
    }).join('');
    const seen = discoveredChapterWords(chapter?.id);
    $('wordsContent').innerHTML = `<section class="lexiconIntro"><p>${esc(chapter?.subtitleKo || '')}</p></section>
      <div class="lexiconRegionList">${cards}</div>
      <button class="lexiconAllButton" data-lexicon-all="chapter"${seen.length ? '' : ' disabled'}>이 구간에서 발견한 단어 전체 보기 <span>${seen.length}</span></button>`;
  }

  function renderConfusionRow(set, upcoming = false) {
    const glyph = globalThis.FlowSigns?.svg(set.glyphSign, { mini: true }) || '';
    const prog = setProgress(set);
    const terms = set.items.map(item =>
      `<span class="${isDiscovered(item.word) ? 'is-seen' : 'is-unseen'}">${esc(item.word)}</span>`
    ).join('<span class="lexiconConfSep" aria-hidden="true"> · </span>');
    const badge = prog.seenCount > 0 ? `<span class="lexiconConfCount">${prog.seenCount}/${prog.totalCount}</span>` : '';
    return `<button type="button" class="lexiconConfRow${upcoming ? ' is-upcoming' : ''}" data-lexicon-conf-set="${esc(set.id)}">
      <span class="lexiconConfGlyph" aria-hidden="true">${glyph}</span>
      <span class="lexiconConfMeta">
        <span class="lexiconConfTitleRow"><strong>${esc(set.titleKo)}</strong>${badge}</span>
        <span class="lexiconConfTerms" lang="zh-Hant">${terms}</span>
        <span class="lexiconConfAxis">${esc(set.axisKo)}</span>
      </span>
    </button>`;
  }

  function renderConfusionHome() {
    const conf = confusionApi();
    if (!conf) { state.view = 'home'; return renderHome(); }
    setHeader('단어장', '혼동 비교');

    const encounteredSets = conf.SETS.filter(set => setProgress(set).isEncountered);
    const upcomingSets = conf.SETS.filter(set => !setProgress(set).isEncountered);
    const encounteredSetIds = new Set(encounteredSets.map(set => set.id));

    const encounteredHtml = encounteredSets.length
      ? `<section class="lexiconConfSection" aria-label="만난 혼동 묶음">
          <h2 class="lexiconConfHeading">만난 묶음</h2>
          <div class="lexiconConfList">${encounteredSets.map(set => renderConfusionRow(set, false)).join('')}</div>
        </section>`
      : `<p class="lexiconEmpty lexiconConfEmpty">아직 본편에서 만난 혼동 묶음이 없어.</p>`;

    const toggleLabel = encounteredSets.length
      ? (state.showAllConfusion ? '아직 안 만난 묶음 접기' : `아직 안 만난 묶음 더 보기 (${upcomingSets.length})`)
      : (state.showAllConfusion ? '전체 묶음 접기' : `전체 묶음 먼저 보기 (${upcomingSets.length})`);

    const upcomingHtml = upcomingSets.length
      ? `<div class="lexiconConfToggleWrap">
          <button type="button" class="lexiconConfToggle" data-lexicon-conf-toggle="1" aria-expanded="${Boolean(state.showAllConfusion)}">${esc(toggleLabel)}</button>
        </div>
        ${state.showAllConfusion ? `<section class="lexiconConfSection" aria-label="아직 안 만난 묶음"><div class="lexiconConfList">${upcomingSets.map(set => renderConfusionRow(set, true)).join('')}</div></section>` : ''}`
      : '';

    const visibleCharBlocks = conf.CHARACTER_INDEX.map(entry => {
      const visibleGroups = entry.groups.map(group => {
        const words = state.showAllConfusion
          ? group.words
          : group.words.filter(word => {
              const match = conf.findPrimaryMatch(word);
              return match && encounteredSetIds.has(match.setId);
            });
        if (!words.length) return '';
        const chips = words.map(word => {
          const match = conf.findPrimaryMatch(word);
          const seenCls = isDiscovered(word) ? ' is-seen' : ' is-unseen';
          return `<button type="button" class="lexiconCharChip${seenCls}" lang="zh-Hant" data-lexicon-conf-set="${esc(match?.setId || '')}" data-lexicon-conf-word="${esc(word)}">${esc(word)}</button>`;
        }).join('');
        return `<div class="lexiconCharGroup"><span class="lexiconCharLabel">${esc(group.labelKo)}</span><div class="lexiconCharChips">${chips}</div></div>`;
      }).filter(Boolean).join('');
      if (!visibleGroups) return '';
      return `<div class="lexiconCharBlock"><h3><span lang="zh-Hant">${esc(entry.char)}</span></h3>${visibleGroups}</div>`;
    }).filter(Boolean).join('');

    const charsSection = visibleCharBlocks
      ? `<section class="lexiconCharSection" aria-label="같은 한자">
          <h2 class="lexiconConfHeading">같은 한자</h2>
          ${visibleCharBlocks}
        </section>`
      : '';

    $('wordsContent').innerHTML = `${encounteredHtml}${upcomingHtml}${charsSection}`;
  }

  function renderConfusionDetail() {
    const conf = confusionApi();
    const set = conf?.setById(state.confusionSetId);
    if (!set) { state.view = 'confusion-home'; return renderConfusionHome(); }
    const activeItem = set.items.find(item => item.word === state.confusionWord) || set.items[0];
    state.confusionWord = activeItem.word;
    setHeader(set.titleKo, '혼동 비교');

    const tabsHtml = set.items.map(item => {
      const seenCls = isDiscovered(item.word) ? ' is-seen' : '';
      return `<button type="button" class="lexiconConfTab${seenCls}" lang="zh-Hant" data-lexicon-conf-tab="${esc(item.word)}" aria-pressed="${item.word === activeItem.word}">${esc(item.word)}</button>`;
    }).join('');

    const svg = globalThis.FlowSigns?.svg(activeItem.sign) || '';
    const practice = resolvePracticeAction(set, activeItem.word);
    const practiceHtml = practice
      ? `<button type="button" class="lexiconPracticeBtn" data-lexicon-practice-stage="${esc(practice.stageId)}" data-lexicon-practice-mode="${esc(practice.mode)}"${practice.introId ? ` data-lexicon-practice-intro="${esc(practice.introId)}"` : ''}>
          <span class="lexiconPracticeMeta"><strong>${esc(practice.actionLabel)}</strong><small>${esc(practice.labelKo)}</small></span>
          <span class="lexiconPracticeArrow" aria-hidden="true">›</span>
        </button>`
      : '';

    const tableRows = set.items.map(item =>
      `<button type="button" class="lexiconConfTableRow${item.word === activeItem.word ? ' is-active' : ''}${isDiscovered(item.word) ? ' is-seen' : ''}" data-lexicon-conf-tab="${esc(item.word)}">
        <strong lang="zh-Hant">${esc(item.word)}</strong>
        <span>${esc(item.axisKo)}</span>
      </button>`
    ).join('');

    const pairsHtml = (set.pairs || []).map(pair =>
      `<div class="lexiconConfPair">
        <h3>${esc(pair.label)}</h3>
        <div class="lexiconConfPairItem">
          <p class="lexiconConfPairZh" lang="zh-Hant">${esc(pair.aZh)}</p>
          <p class="lexiconConfPairKo">${esc(pair.aKo)}</p>
        </div>
        <div class="lexiconConfPairItem">
          <p class="lexiconConfPairZh" lang="zh-Hant">${esc(pair.bZh)}</p>
          <p class="lexiconConfPairKo">${esc(pair.bKo)}</p>
        </div>
      </div>`
    ).join('');

    const browseAll = !history.length
      ? `<button type="button" class="lexiconAllButton" data-lexicon-conf-home="1">전체 혼동 비교</button>`
      : '';

    $('wordsContent').innerHTML = `
      <div class="lexiconConfTabs" role="group" aria-label="비교 표현">${tabsHtml}</div>
      <article class="lexiconConfCard">
        <div class="lexiconConfMeaning">
          <span class="lexiconConfMeaningText">${esc(activeItem.meaningKo)}</span>
          <span class="lexiconConfPron">${esc(activeItem.pron)}</span>
        </div>
        <div class="lexiconConfStage">
          ${svg}
          <p class="lexiconConfImageKo">${esc(activeItem.imageKo)}</p>
        </div>
        <div class="lexiconConfExample">
          <p class="lexiconConfExZh" lang="zh-Hant">${highlightTarget(activeItem.exampleZh, activeItem.word)}</p>
          <p class="lexiconConfExKo">${esc(activeItem.exampleKo)}</p>
        </div>
      </article>
      ${practiceHtml}
      <section class="lexiconConfTableSection">
        <h2 class="lexiconConfHeading">한눈에 비교</h2>
        <div class="lexiconConfTable">${tableRows}</div>
      </section>
      ${pairsHtml ? `<section class="lexiconConfPairsSection"><h2 class="lexiconConfHeading">대조 예문</h2>${pairsHtml}</section>` : ''}
      ${browseAll}`;
  }

  function renderRegion() {
    const region = regionById(state.regionId);
    if (!region) { state.view = 'home'; return renderHome(); }
    const chapter = chapterById(region.chapterId);
    setHeader(region.nameKo, chapter?.titleKo || '단어장');
    const groups = C.GROUPS.filter(group => group.regionId === region.id).map(group => {
      const visible = visibleGroupWords(group);
      if (!visible.length) return '';
      const complete = groupIsComplete(group);
      const display = complete ? group.displayZh : visible.join(' · ');
      const note = complete ? group.noteKo : '지금까지 만난 단어부터 나란히 살펴볼 수 있어.';
      return `<button class="lexiconGroupCard" data-lexicon-group="${esc(group.id)}">
        <strong>${esc(group.titleKo)}</strong>
        <span class="lexiconGroupWords" lang="zh-Hant">${esc(display)}</span>
        <span class="lexiconGroupNote">${esc(note)}</span>
      </button>`;
    }).join('');
    const words = discoveredRegionWords(region.id);
    $('wordsContent').innerHTML = `<section class="lexiconIntro"><p>${esc(region.descriptionKo)}</p></section>
      <div class="lexiconGroupList">${groups || '<p class="lexiconEmpty">아직 이 지역에서 발견한 단어가 없어.</p>'}</div>
      <button class="lexiconAllButton" data-lexicon-all="region"${words.length ? '' : ' disabled'}>${esc(region.nameKo)}에서 발견한 단어 전체 보기 <span>${words.length}</span></button>`;
  }

  function renderGroup() {
    const group = groupById(state.groupId);
    if (!group) { state.view = 'region'; return renderRegion(); }
    const region = regionById(group.regionId), visible = visibleGroupWords(group), complete = groupIsComplete(group);
    setHeader(group.titleKo, region?.nameKo || '단어장');
    const related = visibleRelated(group);
    $('wordsContent').innerHTML = `<div class="lexiconCompareList">${visible.map(word => wordButton(word)).join('')}</div>
      <section class="lexiconCompareNote">
        <h2>비교하면</h2>
        <p>${esc(complete ? group.noteKo : '아직 이 묶음의 모든 단어를 만나지는 않았어. 지금까지 만난 단어의 뜻과 용례부터 비교해봐.')}</p>
        ${complete && group.gameNoteKo ? `<h2>게임에서</h2><p>${esc(group.gameNoteKo)}</p>` : ''}
      </section>
      ${related.length ? `<section class="lexiconRelated"><h2>같이 보면</h2><div>${related.map(word => `<button data-lexicon-word="${esc(word)}" lang="zh-Hant">${esc(word)}</button>`).join('')}</div></section>` : ''}`;
  }

  function relatedWordsFor(word) {
    const result = [];
    C.GROUPS.forEach(group => {
      const pool = [...group.words, ...(group.related || [])];
      if (!pool.includes(word)) return;
      pool.forEach(item => { if (item !== word && isDiscovered(item) && !result.includes(item)) result.push(item); });
    });
    return result;
  }

  function renderWord() {
    const word = state.word, detail = WORDS[word];
    if (!detail || !isDiscovered(word)) { state.view = 'home'; return renderHome(); }
    const meta = C.WORD_META[word] || {}, related = relatedWordsFor(word), appearances = encounteredAppearances(word);
    const confMatch = confusionApi()?.findPrimaryMatch(word);
    const confSet = confMatch ? confusionApi()?.setById(confMatch.setId) : null;
    setHeader(word, '개별 단어');
    const appearanceHtml = appearances.length ? appearances.map((item, index) => {
      const region = regionById(item.regionId), chapter = chapterById(item.chapterId);
      return `<li><span>${index === 0 ? '처음 만난 곳' : '다시 나온 곳'}</span><strong>${esc(region?.nameKo || chapter?.titleKo || '여행')} · ${esc(item.stageTitle)}</strong></li>`;
    }).join('') : '<li><strong>현재 여행에서 발견한 단어</strong></li>';
    $('wordsContent').innerHTML = `<article class="lexiconWordDetail">
      <div class="lexiconDetailHero"><h2 lang="zh-Hant">${esc(word)}</h2><div class="lexiconZhuyin">${esc(detail.p || '')}</div><div class="lexiconDetailMeaning">${esc(detail.k || '')}</div></div>
      <section><h3>일반 용례</h3><p class="lexiconSentence" lang="zh-Hant">${esc(detail.ex || '')}</p>${meta.exampleKo ? `<p class="lexiconTranslation">${esc(meta.exampleKo)}</p>` : ''}${meta.usageKo ? `<p class="lexiconUsage">${esc(meta.usageKo)}</p>` : ''}</section>
      <section><h3>게임에서</h3><p>${esc(detail.rule || '')}</p></section>
      ${confSet ? `<section><h3>혼동 비교</h3><button type="button" class="lexiconAllButton lexiconConfBridgeBtn" data-lexicon-conf-set="${esc(confSet.id)}" data-lexicon-conf-word="${esc(confMatch.word)}">${esc(confSet.titleKo)} · ${esc(confSet.items.map(i => i.word).join(' · '))}</button></section>` : ''}
      ${related.length ? `<section class="lexiconRelated"><h3>같이 보면</h3><div>${related.map(item => `<button data-lexicon-word="${esc(item)}" lang="zh-Hant">${esc(item)}</button>`).join('')}</div></section>` : ''}
      <section><h3>여정에서 만난 곳</h3><ol class="lexiconAppearances">${appearanceHtml}</ol></section>
    </article>`;
  }

  function wordsForCurrentScope() {
    if (state.regionId) return discoveredRegionWords(state.regionId);
    return discoveredChapterWords(state.chapterId);
  }

  function renderAll() {
    const region = regionById(state.regionId), chapter = chapterById(state.chapterId);
    const title = region ? `${region.nameKo} 전체 단어` : `${chapter?.titleKo || '여행'} 전체 단어`;
    setHeader(title, '처음 만난 순서');
    const words = wordsForCurrentScope();
    $('wordsContent').innerHTML = words.length ? `<div class="lexiconWordRows">${words.map(word => wordButton(word, true)).join('')}</div>` : '<p class="lexiconEmpty">아직 발견한 단어가 없어.</p>';
  }

  function searchWords(query) {
    const q = query.trim().toLowerCase(), compact = q.replace(/\s+/g, '');
    if (!q) return [];
    return APPEARANCES.orderedWords.filter(word => {
      if (!isDiscovered(word)) return false;
      const detail = WORDS[word];
      return word.toLowerCase().includes(q) || String(detail.k || '').toLowerCase().includes(q) || String(detail.p || '').toLowerCase().replace(/\s+/g, '').includes(compact);
    });
  }

  function renderSearchResults() {
    const target = $('lexiconSearchResults');
    if (!target) return;
    const results = searchWords(state.query);
    target.innerHTML = state.query.trim() ? (results.length ? results.map(word => wordButton(word, true)).join('') : '<p class="lexiconEmpty">발견한 단어 중에는 검색 결과가 없어.</p>') : '<p class="lexiconEmpty">번체 중국어, 한국어 뜻, 주음으로 찾을 수 있어.</p>';
  }

  function renderSearch(options = {}) {
    setHeader('단어 검색', '발견한 단어에서 찾기');
    $('wordsContent').innerHTML = `<section class="lexiconSearch"><label for="lexiconSearchInput">단어 검색</label><input id="lexiconSearchInput" type="search" inputmode="search" autocomplete="off" placeholder="例) 通過 · 통과 · ㄊㄨㄥ" value="${esc(state.query)}"></section><div id="lexiconSearchResults" class="lexiconWordRows"></div>`;
    const input = $('lexiconSearchInput');
    input.addEventListener('input', () => { state.query = input.value; renderSearchResults(); });
    renderSearchResults();
    if (!options.restoring) requestAnimationFrame(() => input.focus());
  }

  function render(options = {}) {
    if (!$('wordsView')) return;
    if (state.view === 'home') renderHome();
    else if (state.view === 'confusion-home') renderConfusionHome();
    else if (state.view === 'confusion-detail') renderConfusionDetail();
    else if (state.view === 'region') renderRegion();
    else if (state.view === 'group') renderGroup();
    else if (state.view === 'word') renderWord();
    else if (state.view === 'all') renderAll();
    else if (state.view === 'search') renderSearch({ restoring: Boolean(options.restore) });
    if (options.restore) restorePosition(options.restore);
    else if (!options.preserveScroll) window.scrollTo(0, 0);
  }

  function navigate(next) {
    history.push(capturePosition());
    state = { ...state, ...next };
    render();
  }

  function exit() {
    if (!globalThis.GameFlow) return;
    if (returnContext && GameFlow.restoreViewContext?.(returnContext)) return;
    GameFlow.resume();
  }

  function back() {
    if (history.length) {
      const previous = history.pop();
      state = previous.state;
      render({ restore: previous });
      return;
    }
    exit();
  }

  function mount() {
    if (mounted || !$('wordsView')) return;
    mounted = true;
    $('wordsBackBtn').addEventListener('click', back);
    $('wordsSearchBtn').addEventListener('click', () => navigate({ view: 'search', query: '' }));
    $('wordsModeBar')?.addEventListener('click', event => {
      const btn = event.target.closest('[data-lexicon-mode]');
      if (!btn) return;
      const nextView = btn.dataset.lexiconMode === 'confusion' ? 'confusion-home' : 'home';
      if (state.view === nextView) return;
      state = { ...state, view: nextView };
      render();
    });
    $('wordsChapterSelect').addEventListener('change', event => {
      state.chapterId = event.target.value;
      state.regionId = null; state.groupId = null; state.word = null;
      store.lastChapterId = state.chapterId; store.lastRegionId = null; saveStore(); render();
    });
    $('wordsContent').addEventListener('click', event => {
      const practiceBtn = event.target.closest('[data-lexicon-practice-stage]');
      if (practiceBtn) {
        launchPractice(
          practiceBtn.dataset.lexiconPracticeStage,
          practiceBtn.dataset.lexiconPracticeMode,
          practiceBtn.dataset.lexiconPracticeIntro || null
        );
        return;
      }
      const confToggle = event.target.closest('[data-lexicon-conf-toggle]');
      if (confToggle) {
        state.showAllConfusion = !state.showAllConfusion;
        render({ preserveScroll: true });
        return;
      }
      const confTab = event.target.closest('[data-lexicon-conf-tab]');
      if (confTab) {
        const nextWord = confTab.dataset.lexiconConfTab;
        if (nextWord && state.confusionWord !== nextWord) {
          state.confusionWord = nextWord;
          render({ preserveScroll: true });
        }
        return;
      }
      const confHomeBtn = event.target.closest('[data-lexicon-conf-home]');
      if (confHomeBtn) {
        const conf = confusionApi();
        const hasAnyEncountered = Boolean(conf?.SETS.some(set => setProgress(set).isEncountered));
        navigate({ view: 'confusion-home', confusionSetId: null, confusionWord: null, showAllConfusion: !hasAnyEncountered });
        return;
      }
      const confSetBtn = event.target.closest('[data-lexicon-conf-set]');
      if (confSetBtn) {
        const setId = confSetBtn.dataset.lexiconConfSet;
        const word = confSetBtn.dataset.lexiconConfWord || null;
        if (!setId || !confusionApi()?.setById(setId)) return;
        navigate({ view: 'confusion-detail', confusionSetId: setId, confusionWord: word });
        return;
      }
      const regionButton = event.target.closest('[data-lexicon-region]');
      if (regionButton) {
        const region = regionById(regionButton.dataset.lexiconRegion);
        if (!region) return;
        store.lastRegionId = region.id; store.lastChapterId = region.chapterId; saveStore();
        navigate({ view: 'region', chapterId: region.chapterId, regionId: region.id, groupId: null, word: null }); return;
      }
      const groupButton = event.target.closest('[data-lexicon-group]');
      if (groupButton) {
        const group = groupById(groupButton.dataset.lexiconGroup);
        if (!group || !visibleGroupWords(group).length) return;
        navigate({ view: 'group', chapterId: group.chapterId, regionId: group.regionId, groupId: group.id, word: null }); return;
      }
      const wordButtonEl = event.target.closest('[data-lexicon-word]');
      if (wordButtonEl) {
        const word = wordButtonEl.dataset.lexiconWord;
        if (!isDiscovered(word)) return;
        navigate({ view: 'word', word }); return;
      }
      const allButton = event.target.closest('[data-lexicon-all]');
      if (allButton && !allButton.disabled) navigate({ view: 'all', groupId: null, word: null });
    });
  }

  function captureOrigin(options) {
    const visible = [...document.querySelectorAll('.appView')].find(view => !view.hidden && view.id !== 'wordsView');
    if (visible) returnContext = options.returnContext || globalThis.GameFlow?.captureViewContext?.() || { viewId: visible.id, scrollY: window.scrollY };
    else if (options.returnContext) returnContext = options.returnContext;
  }

  function open(options = {}) {
    mount();
    captureOrigin(options);
    syncProgress(options.progress);
    history = [];
    state = {
      view: 'home', chapterId: initialChapter(), regionId: null, groupId: null, word: null, query: '',
      confusionSetId: null, confusionWord: null, showAllConfusion: false
    };
    if (options.word && isDiscovered(options.word)) {
      history.push({ state: { ...state }, scrollY: 0, focus: null });
      state = { ...state, view: 'word', word: options.word };
    }
    TacticalGame.closeSheet();
    TacticalGame.showView('words');
    render();
    return true;
  }

  function openConfusion(options = {}) {
    const conf = confusionApi();
    if (!conf) return false;
    mount();
    captureOrigin(options);
    if (options.progress) syncProgress(options.progress);
    history = [];
    const match = options.setId
      ? { setId: options.setId, word: options.word || null }
      : conf.findPrimaryMatch(options.word);
    const set = match ? conf.setById(match.setId) : null;
    if (set) {
      state = {
        view: 'confusion-detail',
        chapterId: initialChapter(),
        regionId: null,
        groupId: null,
        word: null,
        query: '',
        confusionSetId: set.id,
        confusionWord: match.word || set.items[0].word,
        showAllConfusion: false
      };
    } else {
      state = {
        view: 'confusion-home',
        chapterId: initialChapter(),
        regionId: null,
        groupId: null,
        word: null,
        query: '',
        confusionSetId: null,
        confusionWord: null,
        showAllConfusion: Boolean(options.showAll)
      };
    }
    TacticalGame.closeSheet();
    TacticalGame.showView('words');
    render();
    return true;
  }

  globalThis.LexiconRuntime = Object.freeze({
    KEY, open, openConfusion, visitStage, syncProgress,
    isDiscovered,
    snapshot: () => ({ discovered: [...discovered], visitedStages: [...visitedStages], lastChapterId: store.lastChapterId, lastRegionId: store.lastRegionId }),
    __test: Object.freeze({ buildAppearanceIndex, searchWords, resolvePracticeAction })
  });
})();
