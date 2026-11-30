/* Permanent Academic Tower 5-floor functional hub: room selection is separate from tower-wide completion. */
(() => {
  const REGION_ID = 'academic-tower';
  const ENTERED_MILESTONE = 'academic-tower-entered';
  const bundle = globalThis.AcademicTowerContent?.bundle;
  let currentFloor = 1;

  const introForRoom = room => room.introStoryId ||
    (room.id === 'academic-tower-turn-03a-ran-family' ? 'academic-tower-ran-intro' : null);

  function getFloors() {
    if (Array.isArray(bundle?.floors) && bundle.floors.length) return bundle.floors;
    return [{
      id: 'floor-1', floor: 1, labelKo: '1층',
      nameKo: '수로 기록대', nameZh: '水道初稿層',
      themeKo: '기대와 전환',
      noteKo: '장인골과 길목에서 올라온 수로 초고와 검토 메모를 살펴보는 층.'
    }];
  }

  function activeFloor() {
    return currentFloor;
  }

  function startRoom(room, state, progress) {
    const er = globalThis.AcademicTowerEr04A;
    if (er && room.id === er.STAGE_ID &&
        progress.completedStages?.includes(room.id) &&
        !progress.seenStories?.includes('academic-tower-er-result')) {
      return globalThis.GameFlow?.playStory?.('academic-tower-er-result', { returnTo: REGION_ID });
    }
    const introId = introForRoom(room);
    if (introId && !progress.seenStories?.includes(introId)) {
      return globalThis.GameFlow?.playStory?.(introId, {
        stageAfterStory: room.id, returnTo: REGION_ID,
        beat: er && room.id === er.STAGE_ID && progress.lastLocation?.nodeId === 'story:' + introId
          ? progress.lastLocation.beat : 0
      });
    }
    return globalThis.GameFlow?.playStage?.(room.id, {
      mode: state === 'complete' ? 'replay' : 'first-play', returnTo: REGION_ID
    });
  }

  function roomState(room, progress) {
    const completed = new Set(progress?.completedStages || []);
    if (completed.has(room.id)) return 'complete';
    if (!(room.requires || []).every(id => completed.has(id))) return 'locked';
    const introAlreadyRead = room.introStoryId && progress?.seenStories?.includes(room.introStoryId);
    // A previously started 03B visit remains accessible in old saves even
    // if they predate the newly added Market M4 prerequisite.
    if (!introAlreadyRead && !(room.requiresStories || []).every(id => progress?.seenStories?.includes(id))) return 'locked';
    if (room.requiresRainPassed && !globalThis.JourneyProgress?.hasRainPassed?.(progress)) return 'locked';
    const journeyNode = globalThis.JourneyProgress?.getNode?.(`stage:${room.id}`);
    if (journeyNode && !globalThis.JourneyProgress.isAvailable(journeyNode, progress)) {
      const introId = introForRoom(room);
      const intro = introId && globalThis.JourneyProgress.getNode(`story:${introId}`);
      if (!intro || !globalThis.JourneyProgress.isAvailable(intro, progress)) return 'locked';
    }
    return room.implemented ? 'available' : 'planned';
  }

  function canEnter(progress) {
    return Array.isArray(progress?.completedMilestones) && progress.completedMilestones.includes(ENTERED_MILESTONE);
  }

  function isRoomVisible(room, progress) {
    const completed = progress?.completedStages || [];
    const seen = progress?.seenStories || [];
    // Do not reveal 03B before 03A is completed (except legacy saves that already opened 03B intro).
    if (room.id === 'academic-tower-turn-03b-ran-village') {
      return completed.includes('academic-tower-turn-03a-ran-family') ||
        seen.includes('academic-tower-ran-village-intro');
    }
    // Keep 04A completely hidden from Floor 3 until Chapter 2 rain has passed (zero spoiler).
    if (room.id === 'academic-tower-turn-04a-er-family') {
      return Boolean(globalThis.JourneyProgress?.hasRainPassed?.(progress));
    }
    return true;
  }

  function roomsForFloor(floorNum, progress) {
    return (bundle?.rooms || [])
      .filter(room => (room.floor || 1) === floorNum && isRoomVisible(room, progress))
      .sort((a, b) => String(a.floorCode || a.number).localeCompare(String(b.floorCode || b.number)));
  }

  function roleBadgeFor(room) {
    if (room.roomKind === 'reading-v03') return { kind: 'reading-v03', label: '자유 연구' };
    if (room.roomKind === 'fieldwork') return { kind: 'fieldwork', label: '현장 답사' };
    if (room.roomKind === 'story' && (room.floor || 1) !== 1) return { kind: 'story', label: '이야기 연구' };
    return null;
  }

  function makeRoomButton(room, progress) {
    const state = roomState(room, progress);
    const completed = progress?.completedStages || [];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'academicTowerRoom';
    button.dataset.roomId = room.id;
    button.dataset.state = state;
    if (room.roomKind) button.dataset.roomKind = room.roomKind;
    button.disabled = state === 'locked' || state === 'planned';

    const number = document.createElement('span');
    number.className = 'academicTowerRoomNumber';
    number.textContent = room.floorCode || room.number;

    const names = document.createElement('span');
    names.className = 'academicTowerRoomNames';

    const titleRow = document.createElement('span');
    titleRow.className = 'academicTowerRoomTitleRow';
    const ko = document.createElement('strong');
    ko.textContent = room.titleKo;
    titleRow.append(ko);
    const badge = roleBadgeFor(room);
    if (badge) {
      const pill = document.createElement('span');
      pill.className = 'academicRoomBadge';
      pill.dataset.kind = badge.kind;
      pill.textContent = badge.label;
      titleRow.append(pill);
    }
    names.append(titleRow);

    const terms = document.createElement('span');
    terms.className = 'academicTowerRoomTerms';
    terms.lang = 'zh-Hant';
    terms.textContent = (room.expressions && room.expressions.length)
      ? room.expressions.join(' · ')
      : (room.titleZh || (room.optional ? '선택 연구' : '종합'));
    names.append(terms);

    if (state === 'locked') {
      const prerequisite = document.createElement('small');
      const missing = (room.requires || []).filter(id => !completed.includes(id));
      prerequisite.textContent = missing.length
        ? `먼저 연구: ${missing.map(id => {
            const target = bundle.rooms.find(candidate => candidate.id === id);
            return target ? `${target.floorCode ? `${target.floorCode} ` : ''}${target.titleKo}` : id;
          }).join(' · ')}`
        : '여정에서 앞선 이야기를 먼저 확인해.';
      names.append(prerequisite);
    }

    const stateLabel = document.createElement('span');
    stateLabel.className = 'academicTowerRoomState';
    stateLabel.textContent = state === 'complete' ? '✓ 연구 완료'
      : state === 'available' ? '연구하기'
      : state === 'planned' ? '준비 중' : '잠김';

    const stateWord = state === 'complete' ? '연구 완료 · 다시 연구'
      : state === 'available' ? '연구하기'
      : state === 'planned' ? '준비 중' : '잠김';
    button.setAttribute('aria-label', `${room.floorCode || room.number} ${ko.textContent} · ${stateWord}`);

    button.append(number, names, stateLabel);
    if (!button.disabled) {
      button.onclick = () => startRoom(room, state, progress);
    }
    return button;
  }

  function makePlannedSlotButton(slot) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'academicTowerRoom';
    button.dataset.state = 'planned';
    button.dataset.plannedCode = slot.code;
    button.disabled = true;

    const number = document.createElement('span');
    number.className = 'academicTowerRoomNumber';
    number.textContent = slot.code;

    const names = document.createElement('span');
    names.className = 'academicTowerRoomNames';
    const ko = document.createElement('strong');
    ko.textContent = slot.titleKo;
    names.append(ko);
    if (Array.isArray(slot.expressions) && slot.expressions.length) {
      const terms = document.createElement('span');
      terms.className = 'academicTowerRoomTerms';
      terms.lang = 'zh-Hant';
      terms.textContent = slot.expressions.join(' · ');
      names.append(terms);
    }

    const stateLabel = document.createElement('span');
    stateLabel.className = 'academicTowerRoomState';
    stateLabel.textContent = '준비 중';

    button.setAttribute('aria-label', `${slot.code} ${slot.titleKo} · 준비 중`);
    button.append(number, names, stateLabel);
    return button;
  }

  function makeGroup(title, key, noteText = '') {
    const group = document.createElement('section');
    group.className = 'academicHubGroup';
    group.dataset.group = key;
    if (title) {
      const heading = document.createElement('h3');
      heading.textContent = title;
      group.append(heading);
    }
    if (noteText) {
      const note = document.createElement('p');
      note.className = 'academicHubNote';
      note.textContent = noteText;
      group.append(note);
    }
    return group;
  }

  function renderFloorTabs(floors, progress) {
    const nav = document.getElementById('academicTowerFloors');
    if (!nav) return;
    const completed = progress?.completedStages || [];
    nav.replaceChildren();
    for (const floor of floors) {
      const visibleRooms = roomsForFloor(floor.floor, progress);
      const doneCount = visibleRooms.filter(room => completed.includes(room.id)).length;
      const isSelected = floor.floor === currentFloor;
      const isPlannedOnly = visibleRooms.length === 0;
      const isAllDone = visibleRooms.length > 0 && doneCount === visibleRooms.length;

      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'academicFloorTab';
      tab.setAttribute('role', 'tab');
      tab.dataset.floor = String(floor.floor);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('aria-controls', 'academicTowerRooms');
      if (isPlannedOnly) tab.dataset.planned = 'true';
      if (isAllDone) tab.dataset.complete = 'true';

      const label = document.createElement('strong');
      label.textContent = floor.labelKo;
      const cue = document.createElement('small');
      cue.textContent = isPlannedOnly ? '예정' : isAllDone ? '✓' : `${doneCount}/${visibleRooms.length}`;
      const cueText = isPlannedOnly ? '준비 중' : `${doneCount}/${visibleRooms.length} 완료`;
      tab.setAttribute('aria-label', `${floor.labelKo} ${floor.nameKo} · ${cueText}`);

      tab.append(label, cue);
      tab.onclick = () => selectFloor(floor.floor);
      nav.append(tab);
    }
  }

  function renderFloorOne(list, floorRooms, progress) {
    const groups = [
      {
        key: 'first',
        title: '첫 기록',
        rooms: floorRooms.filter(room => room.number === '01')
      },
      {
        key: 'branch',
        title: '두 갈래 연구',
        note: '어느 쪽부터 살펴봐도 좋아.',
        rooms: floorRooms.filter(room => room.number === '02' || room.number === '03')
      },
      {
        key: 'synthesis',
        title: '기록 종합',
        rooms: floorRooms.filter(room => room.number === '04' || room.number === '05')
      }
    ];
    for (const config of groups) {
      if (!config.rooms.length) continue;
      const group = makeGroup(config.title, config.key, config.note || '');
      for (const room of config.rooms) {
        group.append(makeRoomButton(room, progress));
      }
      list.append(group);
    }
  }

  function renderUpperFloor(list, floor, floorRooms, progress) {
    if (floorRooms.length) {
      const group = makeGroup('', 'floor-rooms');
      for (const room of floorRooms) {
        group.append(makeRoomButton(room, progress));
      }
      list.append(group);
    }
    const planned = Array.isArray(floor.plannedSlots) ? floor.plannedSlots : [];
    if (planned.length) {
      const plannedGroup = makeGroup('', 'planned');
      const heading = document.createElement('h4');
      heading.className = 'academicPlannedHeading';
      heading.textContent = floorRooms.length ? '앞으로 열릴 연구' : '준비 중인 연구';
      plannedGroup.append(heading);
      for (const slot of planned) {
        plannedGroup.append(makePlannedSlotButton(slot));
      }
      list.append(plannedGroup);
    }
  }

  function render() {
    if (!bundle) return false;
    const progress = globalThis.GameFlow?.progress?.() || { completedStages: [], completedMilestones: [], seenStories: [] };
    const list = document.getElementById('academicTowerRooms');
    const summary = document.getElementById('academicTowerSummary');
    const titleEl = document.getElementById('academicTowerBundleTitle');
    if (!list || !summary) return false;

    const floors = getFloors();
    const floor = floors.find(item => item.floor === currentFloor) || floors[0];
    currentFloor = floor.floor;

    renderFloorTabs(floors, progress);

    const completed = progress.completedStages || [];
    const milestones = progress.completedMilestones || [];
    const floorRooms = roomsForFloor(floor.floor, progress);

    if (titleEl) {
      titleEl.textContent = `${floor.labelKo} · ${floor.nameKo}`;
    }

    if (floor.floor === 1) {
      const completeCount = floorRooms.filter(room => completed.includes(room.id)).length;
      const foundation = milestones.includes('academic-tower-turn-foundation');
      summary.textContent = foundation
        ? '1층 연구 완료 · 첫 관찰 메모를 보관했어.'
        : `${floor.themeKo} · 연구 ${completeCount}/${floorRooms.length} · ${completeCount === floorRooms.length ? '마지막 이야기를 확인해 보자.' : '기록을 살펴보고 연구를 이어가자.'}`;
    } else {
      summary.textContent = `${floor.themeKo} · ${floor.noteKo}`;
    }

    list.replaceChildren();
    list.dataset.floor = String(floor.floor);
    if (floor.floor === 1) {
      renderFloorOne(list, floorRooms, progress);
    } else {
      renderUpperFloor(list, floor, floorRooms, progress);
    }

    list.scrollTop = 0;
    return true;
  }

  function selectFloor(floorNum) {
    const target = Number(floorNum);
    const floors = getFloors();
    if (!floors.some(item => item.floor === target)) return false;
    currentFloor = target;
    return render();
  }

  function showHub(floorNum) {
    if (!bundle) return false;
    if (floorNum !== undefined) {
      const target = Number(floorNum);
      if (getFloors().some(item => item.floor === target)) currentFloor = target;
    }
    globalThis.TacticalGame?.showView?.('academicTower');
    render();
    window.scrollTo(0, 0);
    return true;
  }

  function enter(regionId, progress) {
    if (regionId !== REGION_ID || !canEnter(progress)) return false;
    return showHub();
  }

  for (const id of ['academicTowerBack', 'academicTowerBackFooter']) {
    document.getElementById(id)?.addEventListener('click', () => globalThis.GameFlow?.showWorld?.());
  }
  for (const id of ['academicTowerJourney', 'academicTowerJourneyFooter']) {
    document.getElementById(id)?.addEventListener('click', () => globalThis.GameFlow?.showRegionPractice?.(REGION_ID));
  }

  globalThis.AcademicTowerRuntime = Object.freeze({
    REGION_ID, ENTERED_MILESTONE, roomState, canEnter, render, showHub, enter, selectFloor, activeFloor
  });
})();
