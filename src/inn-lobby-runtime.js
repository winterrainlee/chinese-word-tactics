/* Real progress adapter for the approved C illustration. No fixture state or quests. */
(() => {
  const $ = id => document.getElementById(id);
  const strings = value => Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];
  const CHAPTER2_ACTIVE_STORIES = Object.freeze([
    'chapter2-council-first-intro', 'chapter2-council-first-result', 'chapter2-council-inn-report',
    'chapter2-border-first-intro', 'chapter2-border-first-result',
    'chapter2-council-joint-intro', 'chapter2-council-joint-result', 'chapter2-inn-departure-prep',
    'chapter2-border-departure-intro'
  ]);
  const CHAPTER2_ACTIVE_STAGES = Object.freeze([
    'council-stage-01-minutes', 'border-stage-01-notice',
    'council-stage-02-joint', 'border-stage-02-departure'
  ]);
  const OBJECT_WORDS = Object.freeze({
    table: Object.freeze({ zh: '餐桌', pronunciation: 'ㄘㄢ ㄓㄨㄛ', ko: '식탁', note: '빈자리에 앉아 잠깐 쉴 수 있겠네.' }),
    pot: Object.freeze({ zh: '茶壺', pronunciation: 'ㄔㄚˊ ㄏㄨˊ', ko: '찻주전자', note: '차가 남아 있는 주전자야.' }),
    cup: Object.freeze({ zh: '茶杯', pronunciation: 'ㄔㄚˊ ㄅㄟ', ko: '찻잔', note: '작은 잔이 식탁 위에 놓여 있어.' }),
    ledger: Object.freeze({ zh: '帳簿', pronunciation: 'ㄓㄤˋ ㄅㄨˋ', ko: '장부', note: '여관 주인이 쓰는 장부야.' }),
    wet: Object.freeze({ zh: '濕行李', pronunciation: 'ㄕ ㄒㄧㄥˊ ㄌㄧˇ', ko: '젖은 짐', note: '비에 젖은 짐을 문 옆에 두고 말리는 중이야.' }),
    water: Object.freeze({ zh: '水跡', pronunciation: 'ㄕㄨㄟˇ ㄐㄧ', ko: '물기', note: '문 옆 바닥에 물기가 남아 있어.' })
  });
  const DIALOGUES = Object.freeze({
    chapter1: Object.freeze({
      phase: 'chapter1',
      zh: '回來了。坐一會兒，休息一下吧。',
      pronunciation: 'ㄏㄨㄟˊ ㄌㄞˊ ㄌㄜ˙ ㄗㄨㄛˋ ㄧ ㄏㄨㄟˇ ㄦ˙ ㄒㄧㄡ ㄒㄧˊ ㄧ ㄒㄧㄚˋ ㄅㄚ˙',
      ko: '돌아왔구나. 잠깐 앉아 쉬어 가렴.'
    }),
    'post-rain': Object.freeze({
      phase: 'post-rain',
      zh: '雨雖然停了，不過外面還是濕的，走路小心一點。',
      pronunciation: 'ㄩˇ ㄙㄨㄟ ㄖㄢˊ ㄊㄧㄥˊ ㄌㄜ˙ ㄅㄨˊ ㄍㄨㄛˋ ㄨㄞˋ ㄇㄧㄢˋ ㄏㄞˊ ㄕˋ ㄕ ㄉㄜ˙ ㄗㄡˇ ㄌㄨˋ ㄒㄧㄠˇ ㄒㄧㄣ ㄧ ㄉㄧㄢˇ',
      ko: '비는 그쳤지만 밖은 아직 젖어 있으니 걸을 때 조심하렴.'
    }),
    'chapter2-active': Object.freeze({
      phase: 'chapter2-active',
      zh: '目前鎮上和北路都還在整理，跑累了就先回來喝杯茶吧。',
      pronunciation: 'ㄇㄨˋ ㄑㄧㄢˊ ㄓㄣˋ ㄕㄤˋ ㄏㄜˊ ㄅㄟˇ ㄌㄨˋ ㄉㄡ ㄏㄞˊ ㄗㄞˋ ㄓㄥˇ ㄌㄧˇ ㄆㄠˇ ㄌㄟˋ ㄌㄜ˙ ㄐㄧㄡˋ ㄒㄧㄢ ㄏㄨㄟˊ ㄌㄞˊ ㄏㄜ ㄅㄟ ㄔㄚˊ ㄅㄚ˙',
      ko: '지금은 마을 안도 북쪽 길도 아직 정리하는 중이니, 돌아다니다 지치면 먼저 돌아와 차 한 잔 마시렴.'
    }),
    'chapter2-complete': Object.freeze({
      phase: 'chapter2-complete',
      zh: '天放晴了，大廳也整理乾淨了。雖然往大城的路還長，不過隨時回來，這裡都替你留著燈。',
      pronunciation: 'ㄊㄧㄢ ㄈㄤˋ ㄑㄧㄥˊ ㄌㄜ˙ ㄉㄚˋ ㄊㄧㄥ ㄧㄝˇ ㄓㄥˇ ㄌㄧˇ ㄍㄢ ㄐㄧㄥˋ ㄌㄜ˙ ㄙㄨㄟ ㄖㄢˊ ㄨㄤˇ ㄉㄚˋ ㄔㄥˊ ㄉㄜ˙ ㄌㄨˋ ㄏㄞˊ ㄔㄤˊ ㄅㄨˊ ㄍㄨㄛˋ ㄙㄨㄟˊ ㄕˊ ㄏㄨㄟˊ ㄌㄞˊ ㄓㄜˋ ㄌㄧˇ ㄉㄡ ㄊㄧˋ ㄋㄧˇ ㄌㄧㄡˊ ㄓㄜ˙ ㄉㄥ',
      ko: '하늘도 맑아졌고 로비도 말끔히 치웠단다. 대도시로 가는 길은 아직 멀지만, 언제든 돌아오면 이곳에 늘 불을 밝혀 두고 있을게.'
    })
  });
  let scenePromise;
  const isChapter2Complete = (value = globalThis.GameFlow?.progress?.() || {}) =>
    strings(value.completedMilestones).includes('chapter2-complete') ||
    strings(value.seenStories).includes('chapter2-border-departure-result');
  const isChapter2Active = (value = globalThis.GameFlow?.progress?.() || {}) => {
    const seen = strings(value.seenStories);
    const done = strings(value.completedStages);
    const drafts = value.fieldDrafts && typeof value.fieldDrafts === 'object' ? Object.keys(value.fieldDrafts) : [];
    return CHAPTER2_ACTIVE_STORIES.some(id => seen.includes(id)) ||
      CHAPTER2_ACTIVE_STAGES.some(id => done.includes(id) || drafts.includes(id));
  };
  const stateFor = (value = globalThis.GameFlow?.progress?.() || {}) => ({
    board: !!globalThis.FirstFreeQuest?.boardUnlocked?.(value),
    rain: !!globalThis.JourneyProgress?.hasRainPassed?.(value) && !isChapter2Complete(value),
    newQuest: !!globalThis.NorthForestWorld?.hasNewBoardQuest?.(value)
  });
  function dialogueFor(value = globalThis.GameFlow?.progress?.() || {}) {
    if (isChapter2Complete(value)) return DIALOGUES['chapter2-complete'];
    if (isChapter2Active(value)) return DIALOGUES['chapter2-active'];
    if (globalThis.JourneyProgress?.hasRainPassed?.(value)) return DIALOGUES['post-rain'];
    return DIALOGUES.chapter1;
  }
  function keeperPendingEvents(value = globalThis.GameFlow?.progress?.() || {}) {
    const events = [];
    if (globalThis.Chapter1Finale?.isReady?.(value)) events.push('chapter1-finale');
    if (globalThis.Chapter2Rain?.needsIntro?.(value)) return events;
    const seen = strings(value.seenStories);
    const reportId = globalThis.Chapter2Fields?.reportId || 'chapter2-council-inn-report';
    const prepId = globalThis.Chapter2Fields?.prepId || 'chapter2-inn-departure-prep';
    if (seen.includes('chapter2-council-first-result') &&
      !seen.includes('chapter2-council-joint-result') &&
      !seen.includes(reportId)) events.push('council-report');
    if (prepId && seen.includes('chapter2-council-joint-result') && !seen.includes(prepId)) events.push('departure-prep');
    if (globalThis.FirstFreeQuest?.needsOffer?.(value)) events.push('free-quest-offer');
    if (globalThis.FirstFreeQuest?.needsReport?.(value)) events.push('free-quest-report');
    return events;
  }
  const hasKeeperNotice = (value = globalThis.GameFlow?.progress?.() || {}) => keeperPendingEvents(value).length > 0;
  const visible = (condition, state) => (condition.all || []).every(k => state[k]) &&
    (condition.none || []).every(k => !state[k]);
  function sheet(entry) {
    InnSceneUtils.info('innLobbyScene', entry);
  }
  function interact(kind) {
    if (kind === 'room') return WorldInn.openRoom();
    if (kind === 'outside') return GameFlow.showWorld();
    if (kind === 'board') return FirstFreeQuest.openBoardSheet();
    if (kind === 'talk') {
      if (globalThis.Chapter1Finale?.isReady?.()) return Chapter1Finale.openFinaleInnSheet({ fromLobby: true });
      if (globalThis.Chapter2Rain?.needsIntro?.()) return WorldInn.openRoom();
      const progress = GameFlow.progress();
      const reportId = Chapter2Fields.reportId, prepId = Chapter2Fields.prepId;
      const needsReport = progress.seenStories.includes('chapter2-council-first-result') &&
        !progress.seenStories.includes('chapter2-council-joint-result') &&
        !progress.seenStories.includes(reportId);
      const needsPrep = Boolean(prepId) && progress.seenStories.includes('chapter2-council-joint-result') && !progress.seenStories.includes(prepId);
      if (needsReport || needsPrep) {
        InnSceneUtils.info('innLobbyScene',{note: needsPrep && !needsReport
          ? '대도시로 떠나기 전, 여관 주인에게 인사할 수 있어.'
          : '여관 주인이 회의 소식을 기다리고 있어.'});
        const panel = $('innLobbyInfo').querySelector('.innInfo');
        const choice = (label,open) => {
          const button=document.createElement('button'); button.type='button'; button.className='innTranslation';
          button.textContent=label; button.onclick=open; panel.append(button);
        };
        if (needsPrep) {
          choice('대도시로 떠날 인사하기',()=>GameFlow.playStory(prepId,{
            beat:progress.lastLocation?.nodeId==='story:'+prepId ? progress.lastLocation.beat : 0
          }));
        }
        if (needsReport) {
          choice('회의 이야기 전하기',()=>GameFlow.playStory(reportId,{
            beat:progress.lastLocation?.nodeId==='story:'+reportId ? progress.lastLocation.beat : 0
          }));
        }
        if (FirstFreeQuest.needsOffer(progress)) choice('자유 의뢰 듣기',()=>FirstFreeQuest.openOfferSheet());
        if (FirstFreeQuest.needsReport(progress)) choice('자유 의뢰 보고하기',()=>FirstFreeQuest.openReportSheet());
        return;
      }
      if (FirstFreeQuest.needsOffer(progress)) return FirstFreeQuest.openOfferSheet();
      if (FirstFreeQuest.needsReport(progress)) return FirstFreeQuest.openReportSheet();
      const line = dialogueFor(progress);
      return InnSceneUtils.info('innLobbyScene', { dialogue: true, zh: line.zh, pronunciation: line.pronunciation, ko: line.ko });
    }
    if (OBJECT_WORDS[kind]) sheet(OBJECT_WORDS[kind]);
  }
  function ensure() {
    if ($('innLobbyView')) return;
    const view = document.createElement('main');
    view.id='innLobbyView'; view.className='innRoomShell appView'; view.hidden=true;
    view.innerHTML=`<header class="innRoomTopbar globalNavHeader"><button id="innLobbyBack" class="iconbtn" aria-label="물길마을 지도로 돌아가기">←</button><div class="innRoomHeading"><div class="stagekicker">여관 · 客棧</div><h1>1층 로비</h1></div><button id="innLobbyMenu" class="iconbtn" type="button" data-flow-menu aria-label="여행 메뉴">☰</button></header><section id="innLobbyScene" class="innLayerScene" aria-label="여관 로비"><div id="innLobbyLayers"></div><div id="innLobbyTargets"></div></section><div id="innLobbyStatus" class="innSceneStatus" role="status"></div><div id="innLobbyInfo"></div>`;
    $('app').append(view);
    $('innLobbyBack').onclick=()=>GameFlow.showWorld();
    $('innLobbyMenu').onclick=()=>GameFlow.showMenu();
    InnSceneUtils.panel($('innLobbyScene'),$('innLobbyInfo'));
  }
  function loadScene() {
    if (!scenePromise) scenePromise=(async()=>{
      const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
      try {
        const res=await fetch('./assets/inn-lobby-c/scene.json',{signal:controller.signal});
        if(!res.ok) throw Error('scene');
        return await res.json();
      } finally {clearTimeout(timer);}
    })().catch(e=>{scenePromise=null;throw e;});
    return scenePromise;
  }
  async function render() {
    const status=$('innLobbyStatus');
    status.textContent='로비를 불러오는 중…';
    try {
      const progress=globalThis.GameFlow?.progress?.() || {};
      const scene=await loadScene(), state=stateFor(progress), keeperNotice=hasKeeperNotice(progress);
      $('innLobbyScene').dataset.state=`${+state.board}${+state.rain}${+state.newQuest}`;
      const objects=scene.objects.filter(o=>visible(scene.conditions[o.condition],state));
      const active=new Set(objects.map(o=>o.interaction).filter(Boolean));
      const layers=document.createDocumentFragment(), targets=document.createDocumentFragment();
      for(const o of objects) {
        if(!o.asset) continue;
        const asset=scene.assets[o.asset];
        const img=InnSceneUtils.image(o.id,'./assets/inn-lobby-c/'+asset.src,scene.placements[o.placement],o.z,()=>{
          status.replaceChildren(document.createTextNode('그림 일부를 불러오지 못했어. '),retryButton());
        },asset.clipPath);
        if(o.interaction)img.dataset.hintFor=o.interaction;
        layers.append(img);
      }
      for(const [id,action] of Object.entries(scene.interactions)) {
        if(!active.has(id)) continue;
        const label=id==='keeper'&&keeperNotice ? `${action.label} · 전할 이야기가 있음` : action.label;
        const target=InnSceneUtils.target(id,label,action.hit,action.priority,()=>interact(action.kind));
        if(id==='keeper'&&keeperNotice){
          target.classList.add('has-notice');
          const notice=document.createElement('i');notice.className='innKeeperNotice';notice.setAttribute('aria-hidden','true');
          target.append(notice);
        }
        if(!objects.some(o=>o.interaction===id&&o.asset))InnSceneUtils.point(target,50,id==='stairs'?75:50);
        targets.append(target);
      }
      $('innLobbyLayers').replaceChildren(layers);$('innLobbyTargets').replaceChildren(targets);
      status.textContent='';
      InnSceneUtils.visit($('innLobbyScene'),['keeper','pot','stairs']);
    } catch {
      status.replaceChildren(document.createTextNode('로비를 불러오지 못했어. '),retryButton());
      const room=document.createElement('button');room.textContent='소년의 방';room.onclick=()=>WorldInn.openRoom();status.append(room);
    }
  }
  function retryButton() {const b=document.createElement('button');b.textContent='다시 불러오기';b.onclick=render;return b;}
  function open() {
    ensure();GameFlow.visitInn();TacticalGame.closeSheet();TacticalGame.showView('innLobby');
    render();window.scrollTo(0,0);
  }
  globalThis.InnLobby=Object.freeze({
    OBJECT_WORDS, DIALOGUES, open, stateFor, dialogueFor, keeperPendingEvents, hasKeeperNotice, visible, interact
  });
})();
