/* Isolated chapter playtest launcher runtime.
   No-op on production index.html unless ?playtest=<preset> is present.
   When active, replaces globalThis.GameStorage with a private in-memory store
   so the device's real localStorage save is never modified. */
(() => {
  const TUTORIAL_STAGES = [
    'stage-0', 'stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5'
  ];
  const GATE_STAGES = [
    'gate-stage-1', 'gate-stage-2', 'gate-stage-3', 'gate-stage-4',
    'gate-stage-5', 'gate-stage-6', 'gate-stage-7'
  ];
  const WORKSHOP_STAGES = [
    'workshop-stage-1', 'workshop-stage-2', 'workshop-stage-3', 'workshop-stage-4',
    'workshop-stage-5', 'workshop-stage-6', 'workshop-stage-7'
  ];
  const MARKET_STAGES = [
    'market-stage-1', 'market-stage-2', 'market-stage-3', 'market-stage-4',
    'market-stage-5', 'market-stage-6', 'market-stage-7', 'market-stage-8'
  ];
  const CHAPTER1_STAGES = [
    ...TUTORIAL_STAGES, ...GATE_STAGES, ...WORKSHOP_STAGES, ...MARKET_STAGES
  ];
  const NORTH_FOREST_STAGES = [
    'first-free-quest-forest',
    'north-forest-stage-2', 'north-forest-stage-3', 'north-forest-stage-4',
    'north-forest-stage-5', 'north-forest-stage-6', 'north-forest-stage-7',
    'north-forest-stage-8'
  ];

  const PROLOGUE_STORIES = [
    'prologue-departure', 'prologue-forest-edge', 'chapter1-roadside-merchant'
  ];
  const GATE_STORIES = [
    'gate-arrival', 'gate-after-entry', 'gate-bell-task', 'gate-after-bell',
    'gate-route-task', 'gate-after-route', 'gate-cart-task', 'gate-after-obstacle',
    'gate-narrow-gate-task', 'gate-after-narrow-gate', 'gate-after-leading',
    'gate-convoy-task', 'gate-after-convoy'
  ];
  const WORKSHOP_STORIES = [
    'workshop-arrival', 'workshop-after-w1', 'workshop-w2-setup', 'workshop-after-w2',
    'workshop-w3-setup', 'workshop-after-w3', 'workshop-w4-setup', 'workshop-after-w4',
    'workshop-w5-setup', 'workshop-after-w5', 'workshop-w6-setup', 'workshop-after-w6',
    'workshop-before-core', 'workshop-finale'
  ];
  const MARKET_STORIES = [
    'market-arrival', 'market-after-m1', 'market-m2-setup', 'market-after-m2',
    'market-m3-setup', 'market-after-m3', 'market-m4-setup', 'market-after-m4',
    'market-m5-setup', 'market-after-m5', 'market-m6-setup', 'market-after-m6',
    'market-m7-setup', 'market-after-m7', 'market-m8-setup', 'market-after-m8'
  ];
  const CHAPTER1_STORIES = [
    ...PROLOGUE_STORIES, ...GATE_STORIES, ...WORKSHOP_STORIES, ...MARKET_STORIES,
    'chapter1-inn-convergence', 'chapter1-room-finale'
  ];
  const FIRST_QUEST_STORIES = [
    'first-free-quest-accepted', 'first-free-quest-report', 'quest-board-installed'
  ];
  const NORTH_FOREST_STORIES = [
    ...FIRST_QUEST_STORIES,
    'north-forest-signs-request', 'north-forest-after-f2', 'north-forest-signs-report',
    'north-forest-material-request', 'north-forest-after-f4', 'north-forest-material-report',
    'north-forest-bundle-request', 'north-forest-after-f6', 'north-forest-bundle-report',
    'north-forest-road-request', 'north-forest-road-arrival', 'north-forest-epilogue'
  ];
  const TOWER_CORE_STAGES = [
    'academic-tower-turn-01-que', 'academic-tower-turn-02-raner',
    'academic-tower-turn-03-expectation', 'academic-tower-turn-04-faner',
    'academic-tower-turn-05-synthesis', 'academic-tower-turn-03a-ran-family'
  ];
  const TOWER_CORE_STORIES = [
    'academic-tower-arrival', 'academic-tower-turn-intro', 'academic-tower-turn-after-que',
    'academic-tower-turn-before-faner', 'academic-tower-turn-before-synthesis',
    'academic-tower-turn-result', 'academic-tower-ran-intro', 'academic-tower-ran-result'
  ];

  const makeJourney = ({
    innVisited = false,
    heardCouncilNotice = false,
    seenStories = [],
    completedStages = [],
    completedMilestones = [],
    acknowledgedNodes = [],
    lastLocation = { view: 'world' }
  } = {}) => ({
    innVisited,
    ...(heardCouncilNotice ? { heardCouncilNotice: true } : {}),
    seenStories: [...seenStories],
    completedStages: [...completedStages],
    completedMilestones: [...completedMilestones],
    acknowledgedNodes: [...acknowledgedNodes],
    stageOutcomes: {},
    sideResearchProgress: {},
    lastLocation
  });

  const PRESETS = Object.freeze({
    'chapter1-world': Object.freeze({
      id: 'chapter1-world',
      group: 'chapter-1',
      labelKo: '1장 · 물길마을 월드맵',
      noteKo: '튜토리얼 완료 직후. 길목·장인골·장터 세 갈래를 자유롭게 시작.',
      journey: makeJourney({
        seenStories: PROLOGUE_STORIES,
        completedStages: TUTORIAL_STAGES,
        completedMilestones: [],
        lastLocation: { view: 'world' }
      }),
      world: { visited: [], completedMilestones: [] },
      entry: 'world'
    }),
    'chapter1-all': Object.freeze({
      id: 'chapter1-all',
      group: 'chapter-1',
      labelKo: '1장 · 전체 여정 열람',
      noteKo: '길목 G1~G7 · 장인골 W1~W7 · 장터 M1~M8 · 여관까지 완료. 어느 판이든 바로 재플레이.',
      journey: makeJourney({
        innVisited: true,
        seenStories: CHAPTER1_STORIES,
        completedStages: CHAPTER1_STAGES,
        completedMilestones: ['gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete'],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: ['gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete']
      },
      entry: 'journey'
    }),
    'prologue': Object.freeze({
      id: 'prologue',
      group: 'chapter-1',
      labelKo: '프롤로그 · 처음부터',
      noteKo: '본편 저장을 건드리지 않고 고향을 떠나는 장면부터 확인.',
      journey: makeJourney({
        seenStories: [],
        completedStages: [],
        completedMilestones: [],
        lastLocation: null
      }),
      world: { visited: [], completedMilestones: [] },
      entry: 'story:prologue-departure'
    }),
    'north-forest': Object.freeze({
      id: 'north-forest',
      group: 'north-forest',
      labelKo: '북쪽 숲 · 의뢰 진입',
      noteKo: '1장 완료 + 큰비 통과 + 첫 버섯 의뢰 완료. 여관 의뢰 게시판과 북쪽 숲 바로 진입.',
      journey: makeJourney({
        innVisited: true,
        seenStories: [...CHAPTER1_STORIES, 'chapter2-rain-opening', ...FIRST_QUEST_STORIES],
        completedStages: [...CHAPTER1_STAGES, 'first-free-quest-forest'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'first-free-quest-completed', 'quest-board-unlocked'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'first-free-quest-completed', 'quest-board-unlocked'
        ]
      },
      entry: 'world'
    }),
    'north-forest-all': Object.freeze({
      id: 'north-forest-all',
      group: 'north-forest',
      labelKo: '북쪽 숲 · F1~F8 전체',
      noteKo: '북쪽 숲 모든 의뢰와 스테이지(F1~F8)가 열린 여정 화면으로 바로 이동.',
      journey: makeJourney({
        innVisited: true,
        seenStories: [...CHAPTER1_STORIES, 'chapter2-rain-opening', ...NORTH_FOREST_STORIES],
        completedStages: [...CHAPTER1_STAGES, ...NORTH_FOREST_STAGES],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'first-free-quest-completed', 'quest-board-unlocked',
          'north-forest-familiar'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'first-free-quest-completed', 'quest-board-unlocked',
          'north-forest-familiar'
        ]
      },
      entry: 'region-practice:north-forest'
    }),
    'chapter2-world': Object.freeze({
      id: 'chapter2-world',
      group: 'chapter-2',
      labelKo: '2장 · 월드맵 (회의소·끝마을)',
      noteKo: '큰비 통과 + 회의 소식 확인 완료. 길목·장터·장인골 첫 풍경과 회의소 01·끝마을 01 모두 바로 진입.',
      journey: makeJourney({
        innVisited: true,
        heardCouncilNotice: true,
        seenStories: [...CHAPTER1_STORIES, 'chapter2-rain-opening'],
        completedStages: CHAPTER1_STAGES,
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ]
      },
      entry: 'world'
    }),
    'chapter2-p3': Object.freeze({
      id: 'chapter2-p3',
      group: 'chapter-2',
      labelKo: '2장 · 후반부 (합동 회의부터)',
      noteKo: '회의소 01 · 끝마을 01 완료 상태. 합동 회의(02) → 여관 인사 → 끝마을 출발(02) → 2장 완결까지 바로 체험.',
      journey: makeJourney({
        innVisited: true,
        heardCouncilNotice: true,
        seenStories: [
          ...CHAPTER1_STORIES,
          'chapter2-rain-opening',
          'chapter2-market-first-look',
          'chapter2-council-first-intro',
          'chapter2-council-first-result',
          'chapter2-council-inn-report',
          'chapter2-border-first-intro',
          'chapter2-border-first-result'
        ],
        completedStages: [
          ...CHAPTER1_STAGES,
          'council-stage-01-minutes',
          'border-stage-01-notice'
        ],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ]
      },
      entry: 'world'
    }),
    'chapter2-rain': Object.freeze({
      id: 'chapter2-rain',
      group: 'chapter-2',
      labelKo: '2장 · 큰비 도입부터',
      noteKo: '1장 결말 직후 여관 방 상태. 방을 나서면 큰비 도입 이야기가 바로 시작.',
      journey: makeJourney({
        innVisited: true,
        seenStories: CHAPTER1_STORIES,
        completedStages: CHAPTER1_STAGES,
        completedMilestones: ['gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete'],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: ['gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete']
      },
      entry: 'inn-room'
    }),
    'academic-tower': Object.freeze({
      id: 'academic-tower',
      group: 'academic-tower',
      labelKo: '학술탑 · 5층 허브 (모든 방 열람)',
      noteKo: '1~5층 탭 바로 이동. 1층 1-1~1-5, 2층 2-1~2-3, 3층 3-1·3-2(큰비 후), 4층 4-1 모두 잠금 없이 즉시 확인.',
      journey: makeJourney({
        innVisited: true,
        heardCouncilNotice: true,
        seenStories: [...CHAPTER1_STORIES, 'chapter2-rain-opening', ...TOWER_CORE_STORIES],
        completedStages: [...CHAPTER1_STAGES, ...TOWER_CORE_STAGES],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'academic-tower-entered', 'academic-tower-turn-foundation'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town', 'academic-tower'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete',
          'chapter2-rain-passed', 'academic-tower-entered', 'academic-tower-turn-foundation'
        ]
      },
      entry: 'academic-tower'
    }),
    'academic-tower-fresh': Object.freeze({
      id: 'academic-tower-fresh',
      group: 'academic-tower',
      labelKo: '학술탑 · 첫 입장부터',
      noteKo: '문 앞 도착 이야기(地下密庫·整理層)부터 시작해 5층 허브 입장 흐름을 확인.',
      journey: makeJourney({
        innVisited: true,
        seenStories: [...CHAPTER1_STORIES, 'chapter2-rain-opening'],
        completedStages: CHAPTER1_STAGES,
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ],
        acknowledgedNodes: ['story:chapter1-room-finale'],
        lastLocation: { view: 'world' }
      }),
      world: {
        visited: ['gate-town', 'workshop-town', 'market-town'],
        completedMilestones: [
          'gate-core', 'workshop-core', 'inn-unlocked', 'market-core', 'chapter1-complete', 'chapter2-rain-passed'
        ]
      },
      entry: 'story:academic-tower-arrival'
    })
  });

  function requestedPresetId() {
    if (typeof location === 'undefined' || !location.search) return null;
    try {
      const value = new URLSearchParams(location.search).get('playtest');
      return value && Object.hasOwn(PRESETS, value) ? value : null;
    } catch {
      return null;
    }
  }

  const presetId = requestedPresetId();
  const preset = presetId ? PRESETS[presetId] : null;

  if (!preset) {
    globalThis.PlaytestMode = Object.freeze({
      active: false,
      presetId: null,
      preset: null,
      presets: PRESETS,
      decorateMenu() {}
    });
    return;
  }

  // Build an isolated in-memory storage adapter BEFORE game-storage.js runs.
  // Never calls localStorage.setItem / removeItem so device saves stay intact.
  const memory = new Map();
  try {
    const pref = typeof localStorage !== 'undefined'
      ? localStorage.getItem('chinese-word-tactics-preferences-v1')
      : null;
    if (pref !== null) memory.set('chinese-word-tactics-preferences-v1', pref);
  } catch {}

  memory.set('chinese-word-tactics-journey-v1', JSON.stringify(preset.journey));
  memory.set('chinese-word-tactics-world-v1', JSON.stringify(preset.world));

  globalThis.GameStorage = {
    getItem: key => (memory.has(key) ? memory.get(key) : null),
    setItem: (key, value) => { memory.set(String(key), String(value)); },
    removeItem: key => { memory.delete(String(key)); }
  };

  function injectIndicatorStyle() {
    if (typeof document === 'undefined' || document.getElementById('playtestModeStyle')) return;
    const style = document.createElement('style');
    style.id = 'playtestModeStyle';
    style.textContent = [
      'body.playtestMode::before{content:"";position:fixed;top:0;left:0;right:0;height:3px;background:#b35a2b;z-index:99;pointer-events:none}',
      '.playtestMenuBox{margin:8px 0 12px;padding:10px 12px;border:1px solid #d9b89c;border-radius:14px;background:#fbf2e8;display:grid;gap:8px}',
      '.playtestMenuHead{display:flex;align-items:baseline;justify-content:space-between;gap:8px}',
      '.playtestMenuHead strong{font-size:14px;color:#8c3f19}',
      '.playtestMenuHead span{font-size:11px;color:#7a5a44}',
      '.playtestMenuBox p{margin:0;font-size:12px;line-height:1.4;color:#625042}',
      '.playtestMenuActions{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
      '.playtestMenuActions button{min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid #d2b194;background:#fffdf7;color:#4a2b16;font-size:13px;font-weight:750;cursor:pointer}',
      '.playtestMenuActions button.playtestPrimary{background:#b35a2b;border-color:#b35a2b;color:#fff}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function decorateMenu(sheet) {
    if (!sheet || typeof document === 'undefined') return;
    const existing = sheet.querySelector('.playtestMenuBox');
    if (existing) existing.remove();
    const box = document.createElement('section');
    box.className = 'playtestMenuBox';
    box.setAttribute('aria-label', '시험판 제어');
    box.innerHTML =
      '<div class="playtestMenuHead"><strong>시험판 · ' + preset.labelKo + '</strong><span>저장 격리됨</span></div>' +
      '<p>이 탭의 진행은 메모리에만 유지되며, 이 기기의 본편 저장 기록은 바뀌지 않아.</p>' +
      '<div class="playtestMenuActions">' +
        '<button type="button" class="playtestPrimary" id="playtestSwitchBtn">다른 구간 선택</button>' +
        '<button type="button" id="playtestResetBtn">이 구간 초기화</button>' +
      '</div>';
    const heading = sheet.querySelector('h2');
    if (heading) heading.insertAdjacentElement('afterend', box);
    else sheet.prepend(box);
    box.querySelector('#playtestSwitchBtn').onclick = () => {
      location.href = './playtest.html';
    };
    box.querySelector('#playtestResetBtn').onclick = () => {
      location.reload();
    };
  }

  function enterPreset() {
    if (typeof document !== 'undefined') {
      document.body?.classList.add('playtestMode');
      document.title = '[시험판] ' + preset.labelKo + ' · 따라온 단어들';
      injectIndicatorStyle();
    }

    // Populate Lexicon discovery to match seeded completed stages.
    const lexicon = globalThis.LexiconRuntime;
    if (lexicon?.visitStage && Array.isArray(preset.journey.completedStages)) {
      preset.journey.completedStages.forEach(stageId => {
        try { lexicon.visitStage(stageId); } catch {}
      });
    }

    const flow = globalThis.GameFlow;
    if (!flow) return;
    const entry = preset.entry;
    if (entry === 'world') {
      flow.showWorld();
    } else if (entry === 'journey') {
      flow.showJourney();
    } else if (entry === 'academic-tower') {
      if (globalThis.AcademicTowerRuntime?.showHub) {
        globalThis.AcademicTowerRuntime.showHub();
      } else {
        flow.showRegionHub('academic-tower');
      }
    } else if (entry === 'inn-room') {
      if (globalThis.WorldInn?.openRoom) {
        globalThis.WorldInn.openRoom();
      } else {
        flow.showWorld();
      }
    } else if (entry.startsWith('story:')) {
      flow.playStory(entry.slice('story:'.length));
    } else if (entry.startsWith('region-practice:')) {
      flow.showRegionPractice(entry.slice('region-practice:'.length));
    } else {
      flow.showWorld();
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', enterPreset, { once: true });
    } else {
      setTimeout(enterPreset, 0);
    }
  }

  globalThis.PlaytestMode = Object.freeze({
    active: true,
    presetId: preset.id,
    preset,
    presets: PRESETS,
    decorateMenu
  });
})();
