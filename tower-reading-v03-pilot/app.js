'use strict';

(function initPilotV03() {
  const M = globalThis.TowerPilotV03;
  const root = document.getElementById('app');
  if (!M || !root) return;

  let state = null;
  let glossOpen = false;
  let activeGloss = null;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  function highlight(str, markers) {
    if (!markers || !markers.length) return esc(str);
    const sorted = [...markers].sort((a, b) => b.length - a.length);
    let out = '', i = 0;
    while (i < str.length) {
      const hit = sorted.find(m => str.startsWith(m, i));
      if (hit) { out += '<mark>' + esc(hit) + '</mark>'; i += hit.length; }
      else { out += esc(str[i]); i++; }
    }
    return out;
  }

  /* Minimal road-sign style SVG schemas showing what happens to the left->right meaning stream. */
  function flowSignSvg(sign, opts = {}) {
    const pending = Boolean(opts.pending);
    const mini = Boolean(opts.mini);
    const cls = mini ? '' : 'flow-svg';
    const rightOpacity = pending ? '.32' : '1';
    const rightDash = pending ? ' stroke-dasharray="5 4"' : '';

    if (sign === 'guran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="왼쪽 장점을 먼저 인정해 올리고 오른쪽의 더 무거운 한계로 저울이 기우는 도식">
        <path d="M148 90 L160 64 L172 90 Z" fill="#c7bfb0"/>
        <line x1="120" y1="90" x2="200" y2="90" stroke="#9d9586" stroke-width="2.5" stroke-linecap="round"/>
        <g class="${pending ? '' : 'anim-tilt'}">
          <line x1="48" y1="62" x2="272" y2="62" stroke="#25557a" stroke-width="4" stroke-linecap="round"/>
          <rect x="64" y="36" width="48" height="22" rx="5" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
          <text x="88" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">인정</text>
          <g opacity="${rightOpacity}">
            <rect x="196" y="22" width="66" height="36" rx="6" fill="#25557a"${rightDash}/>
            <text x="229" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${pending ? '한계 ?' : '더 큰 한계'}</text>
          </g>
        </g>
        <circle cx="160" cy="62" r="5" fill="#25557a"/>
      </svg>`;
    }

    if (sign === 'suiran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="앞의 사실 바위를 지우지 않고 위로 부드럽게 넘어 뒤 결론으로 이어지는 도식">
        <rect x="92" y="52" width="60" height="30" rx="7" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="122" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#464d52">사실 유지</text>
        <path class="anim-draw" d="M26 68 H70 C90 68 90 26 122 26 C154 26 158 68 186 68 H282" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round"/>
        <path d="M274 59 L289 68 L274 77" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="238" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">뒤 사실로</text>
      </svg>`;
    }

    if (sign === 'zongran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="점선 가상 파도가 밀려와도 실선 기둥과 뒤 결론이 흔들리지 않는 도식">
        <g class="anim-wave" fill="none" stroke="#b35a2b" stroke-width="2.8" stroke-dasharray="6 4" stroke-linecap="round">
          <path d="M26 34 Q52 22 78 34 T130 34"/>
          <path d="M26 54 Q52 42 78 54 T130 54"/>
          <path d="M26 74 Q52 62 78 74 T130 74"/>
        </g>
        <text x="76" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">가상 · 극한</text>
        <rect x="148" y="16" width="12" height="72" rx="4" fill="#25557a"/>
        <g opacity="${rightOpacity}">
          <line class="${pending ? '' : 'anim-draw'}" x1="168" y1="52" x2="282" y2="52" stroke="#25557a" stroke-width="4.5" stroke-linecap="round"${rightDash}/>
          <path d="M273 43 L289 52 L273 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="228" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '유지될 결론 ?' : '결론 불변'}</text>
        </g>
      </svg>`;
    }

    if (sign === 'yiran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="위아래 배경은 변하지만 가운데 한 줄기 흐름이 끊기지 않고 이어지는 도식">
        <path d="M28 24 H116 L138 38 H212 L232 22 H292" fill="none" stroke="#c8946e" stroke-width="2.5" stroke-dasharray="5 4"/>
        <path d="M28 84 H102 L126 72 H198 L224 86 H292" fill="none" stroke="#c8946e" stroke-width="2.5" stroke-dasharray="5 4"/>
        <text x="86" y="16" font-size="10" font-weight="700" fill="#b35a2b">주변 변화</text>
        <line class="anim-draw" x1="28" y1="52" x2="282" y2="52" stroke="#25557a" stroke-width="5" stroke-linecap="round"/>
        <path d="M273 43 L289 52 L273 61" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="130" y="40" width="60" height="24" rx="12" fill="#fcfaf4" stroke="#25557a" stroke-width="2"/>
        <text x="160" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">依然 지속</text>
      </svg>`;
    }

    if (sign === 'xianran') {
      // Soft translucent light beam using fill-opacity so .anim-pop on parent <g> never makes it solid
      const beamAlpha = pending ? '.10' : '.16';
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="눈앞 단서에서 빛이 비춰져 숨은 추론의 윤곽이 드러나는 도식">
        <g class="anim-pop">
          <polygon points="74,62 214,18 214,88" fill="#25557a" fill-opacity="${beamAlpha}"/>
        </g>
        <circle cx="62" cy="62" r="15" fill="#296548"/>
        <text x="62" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">단서</text>
        <line class="${pending ? '' : 'anim-draw'}" x1="81" y1="60" x2="188" y2="52" stroke="#25557a" stroke-width="3" stroke-linecap="round"${rightDash}/>
        <g opacity="${rightOpacity}">
          <rect x="194" y="32" width="96" height="40" rx="10" fill="#fcfaf4" stroke="#25557a" stroke-width="2.8"${rightDash}/>
          <text x="242" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#25557a">${pending ? '드러난 추론 ?' : '명백한 추론'}</text>
        </g>
      </svg>`;
    }

    if (sign === 'biran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="조건 문이 열리면 경사로를 따라 피할 수 없이 굴러가는 필연 궤도 도식">
        <rect x="26" y="18" width="64" height="28" rx="7" fill="#f8ece4" stroke="#b35a2b" stroke-width="2.2"/>
        <text x="58" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#b35a2b">조건 (若)</text>
        <path class="anim-draw" d="M96 32 H126 L216 76 H278" fill="none" stroke="#25557a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M270 67 L286 76 L270 85" fill="none" stroke="#25557a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle class="anim-pop" cx="171" cy="54" r="8" fill="#25557a"/>
        <text x="244" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">필연 귀결</text>
      </svg>`;
    }

    if (sign === 'dangran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="화자 말풍선 프레임 안에 당연함이 찍혀 있고 바깥의 사실 검증과는 분리된 도식">
        <rect x="26" y="18" width="182" height="62" rx="14" fill="#fcfaf4" stroke="#25557a" stroke-width="3"/>
        <path d="M62 80 L50 94 L78 80" fill="#fcfaf4" stroke="#25557a" stroke-width="3" stroke-linejoin="round"/>
        <text x="117" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#5b656b">화자의 시선 안</text>
        <text x="117" y="65" text-anchor="middle" font-size="14" font-weight="750" fill="#25557a">✓ 當然 (당연시)</text>
        <line x1="224" y1="20" x2="224" y2="84" stroke="#c8c0b2" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="268" cy="50" r="22" fill="none" stroke="#b35a2b" stroke-width="2.5" stroke-dasharray="5 4"/>
        <text x="268" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#b35a2b">사실?</text>
      </svg>`;
    }

    if (sign === 'bujinran') {
      return `<svg class="${cls}" viewBox="0 0 320 104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="전부라는 회색 원에서 반례 한 조각만 떼어내 100퍼센트 단정을 깨는 도식">
        <path d="M136 54 L136 18 A36 36 0 1 0 172 54 Z" fill="#d9cfc0" stroke="#787166" stroke-width="2"/>
        <text x="122" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#464d52">100% 주장</text>
        <g class="anim-pop" opacity="${rightOpacity}">
          <path d="M148 44 L148 10 A34 34 0 0 1 182 44 Z" fill="#25557a"${rightDash}/>
          <line x1="186" y1="30" x2="214" y2="30" stroke="#25557a" stroke-width="2.5"/>
          <text x="256" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#25557a">${pending ? '반례 한 조각 ?' : '부분 반례'}</text>
        </g>
        <text x="254" y="66" text-anchor="middle" font-size="11" fill="#5b656b">전면 부정 아님</text>
      </svg>`;
    }

    return '';
  }

  const header = (title, sub, step = '') =>
    '<header>' +
      '<button type="button" class="back" data-action="home" aria-label="파일럿 목록">‹</button>' +
      '<div class="head"><h1>' + esc(title) + '</h1><small>' + esc(sub) + '</small></div>' +
      (step ? '<span class="step">' + esc(step) + '</span>' : '') +
    '</header>';

  function renderGlossDrawer(glosses) {
    if (!glosses || !glosses.length) return '';
    const picked = glosses.find(g => g.word === activeGloss) || null;
    const chips = glosses.map(g =>
      '<button type="button" class="vocab-chip" lang="zh-Hant" data-action="gloss" data-id="' + esc(g.word) + '" aria-pressed="' + (picked?.word === g.word) + '">' + esc(g.word) + '</button>'
    ).join('');
    const detail = picked
      ? '<p class="vocab-gloss"><strong lang="zh-Hant">' + esc(picked.word) + '</strong><small>' + esc(picked.pron) + '</small> ' + esc(picked.meaningKo) + (picked.inferHintKo ? '<br><small>' + esc(picked.inferHintKo) + '</small>' : '') + '</p>'
      : '';
    return '<details class="vocab-drawer"' + (glossOpen ? ' open' : '') + '>' +
      '<summary><span>어휘 힌트 (' + glosses.length + ')</span><span>' + (glossOpen ? '접기' : '열기') + '</span></summary>' +
      '<div class="vocab-chips">' + chips + '</div>' + detail +
    '</details>';
  }

  /* Layout A: Meaning+Zhuyin -> Flow Sign SVG + 1-line explanation -> Chinese Example */
  function renderContrastLab(st, t) {
    const v = M.activeVariant(state);
    const tabs = t.variants.map(item =>
      '<button type="button" lang="zh-Hant" data-action="explore" data-id="' + esc(item.id) + '" aria-pressed="' + (item.id === v.id) + '">' + esc(item.label) + '</button>'
    ).join('');
    return header(st.title, st.floorLabel, (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="lesson">' +
        '<div class="learn-tabs" role="group" aria-label="표지어 비교">' + tabs + '</div>' +
        '<article class="study-card">' +
          '<div class="meaning-bar"><span class="meaning">' + esc(v.meaning) + '</span><span class="pron">' + esc(v.pron) + '</span></div>' +
          '<div class="flow-stage">' +
            flowSignSvg(v.sign) +
            '<p class="flow-note" aria-live="polite">' + esc(v.note) + '</p>' +
          '</div>' +
          '<div class="paper-body">' +
            '<p class="source-text" lang="zh-Hant">' + highlight(v.sentence, v.markers) + '</p>' +
          '</div>' +
        '</article>' +
        renderGlossDrawer(v.glosses) +
        '<button type="button" class="primary" data-action="next">다음으로</button>' +
      '</section>';
  }

  /* Apply: text-only first; semantic flow sign reveals AFTER user clicks an answer */
  function renderForwardClause(st, t) {
    const right = t.options.find(o => o.id === t.answer);
    const sourceHtml = highlight(t.prefix, t.markers) +
      (state.solved
        ? '<span class="tail-revealed">' + esc(right.textZh) + '</span>'
        : '<span class="pending">……</span>');
    const optionsHtml = t.options.map(o => {
      const cls = state.solved && o.id === t.answer ? 'good' : (!state.solved && state.selected === o.id ? 'wrong-pick' : '');
      return '<button type="button" lang="zh-Hant" data-action="answer" data-id="' + esc(o.id) + '" class="' + cls + '"' + (state.solved ? ' disabled' : '') + '>' +
        '<span class="opt-prefix">' + (state.solved && o.id === t.answer ? '✓' : '↳') + '</span>' + esc(o.textZh) +
      '</button>';
    }).join('');
    const signPanel = state.attempted
      ? '<div class="flow-stage reveal-panel">' + flowSignSvg(t.sign, { pending: !state.solved }) + '</div>'
      : '';
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓' : '다시 살펴보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel, (state.index + 1) + ' / ' + st.tasks.length) +
      '<article class="study-card">' +
        '<div class="paper-body">' +
          '<p class="source-text" lang="zh-Hant">' + sourceHtml + '</p>' +
        '</div>' +
        signPanel +
      '</article>' +
      '<section class="work">' +
        '<h2>' + esc(t.question) + '</h2>' +
        '<div class="options">' + optionsHtml + '</div>' +
        fb +
        (state.solved ? '<button type="button" class="primary" data-action="next">다음으로</button>' : '') +
        renderGlossDrawer(t.glosses) +
      '</section>';
  }

  /* Apply: text-only first; semantic flow sign reveals AFTER user checks a clause */
  function renderScope(st, t) {
    const paragraphHtml = t.segments.map(seg => {
      if (!seg.id) return esc(seg.text);
      const cls = state.solved ? 'role-' + seg.role : '';
      return '<button type="button" class="clause-btn ' + cls + '" lang="zh-Hant" data-action="select-clause" data-id="' + esc(seg.id) + '" aria-pressed="' + (state.selected === seg.id) + '"' + (state.solved ? ' disabled' : '') + '>' + esc(seg.text) + '</button>';
    }).join('');
    const legendHtml = state.solved
      ? '<div class="role-legend">' + t.segments.filter(seg => seg.id).map(seg =>
          '<div class="legend-item"><span class="legend-badge ' + esc(seg.role) + '">' + esc(seg.roleLabel) + '</span><span lang="zh-Hant">' + esc(seg.text) + '</span></div>'
        ).join('') + '</div>'
      : '';
    const signPanel = state.attempted
      ? '<div class="flow-stage reveal-panel">' + flowSignSvg(t.sign) + '</div>'
      : '';
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓' : '다시 살펴보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel, (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="work"><h2>' + esc(t.question) + '</h2></section>' +
      '<article class="study-card">' +
        '<div class="paper-body">' +
          '<p class="scope-paragraph" lang="zh-Hant">' + paragraphHtml + '</p>' +
          legendHtml +
        '</div>' +
        signPanel +
      '</article>' +
      (!state.solved ? '<button type="button" class="primary" data-action="check-clause"' + (state.selected ? '' : ' disabled') + '>확인</button>' : '') +
      fb +
      (state.solved ? '<button type="button" class="primary" data-action="next">다음으로</button>' : '') +
      renderGlossDrawer(t.glosses);
  }

  function renderReading(st, t) {
    const optionsHtml = t.options.map(o => {
      const cls = state.solved && o.id === t.answer ? 'good' : (!state.solved && state.selected === o.id ? 'wrong-pick' : '');
      return '<button type="button" lang="zh-Hant" data-action="answer" data-id="' + esc(o.id) + '" class="' + cls + '"' + (state.solved ? ' disabled' : '') + '>' + esc(o.textZh) + '</button>';
    }).join('');
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓' : '다시 살펴보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel, (state.index + 1) + ' / ' + st.tasks.length) +
      '<article class="study-card">' +
        '<div class="paper-body">' +
          '<p class="source-text final" lang="zh-Hant">' + esc(t.paragraph) + '</p>' +
        '</div>' +
      '</article>' +
      '<section class="work">' +
        '<h2>' + esc(t.question) + '</h2>' +
        '<div class="options">' + optionsHtml + '</div>' +
        fb +
        (state.solved ? '<button type="button" class="primary" data-action="next">마치기</button>' : '') +
        renderGlossDrawer(t.glosses) +
      '</section>';
  }

  function renderHome() {
    const cards = M.studies.map(st =>
      '<button type="button" class="room" data-action="start" data-study="' + esc(st.id) + '">' +
        '<span class="glyph" aria-hidden="true">' + flowSignSvg(st.sign, { mini: true }) + '</span>' +
        '<span><span class="floor-tag">' + esc(st.floorLabel) + '</span><strong>' + esc(st.title) + '</strong><span class="terms" lang="zh-Hant">' + esc(st.zh) + '</span></span>' +
      '</button>'
    ).join('');
    root.innerHTML =
      '<header><div class="head"><small>學術塔</small><h1>문장의 방향</h1></div></header>' +
      '<div class="rooms">' + cards + '</div>';
  }

  function renderDone(st) {
    root.innerHTML = header(st.title, st.floorLabel) +
      '<section class="complete">' +
        '<h2>마쳤어.</h2>' +
        '<button type="button" class="primary" data-action="home">목록으로</button>' +
        '<button type="button" class="secondary" data-action="start" data-study="' + esc(st.id) + '">다시 하기</button>' +
      '</section>';
  }

  function render() {
    if (!state) return renderHome();
    const st = M.studies.find(s => s.id === state.study);
    if (state.done) return renderDone(st);
    const t = M.current(state);
    if (t.kind === 'contrast-lab') root.innerHTML = renderContrastLab(st, t);
    else if (t.kind === 'forward-clause') root.innerHTML = renderForwardClause(st, t);
    else if (t.kind === 'in-text-scope') root.innerHTML = renderScope(st, t);
    else if (t.kind === 'reading') root.innerHTML = renderReading(st, t);
  }

  root.addEventListener('toggle', e => {
    if (e.target.classList?.contains('vocab-drawer')) {
      glossOpen = e.target.open;
      const label = e.target.querySelector('summary span:last-child');
      if (label) label.textContent = glossOpen ? '접기' : '열기';
    }
  }, true);

  root.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn || btn.disabled) return;
    const { action, id, study } = btn.dataset;
    if (action === 'home') {
      state = null; glossOpen = false; activeGloss = null;
      render(); window.scrollTo(0, 0); return;
    }
    if (action === 'start') {
      state = M.fresh(study); glossOpen = false; activeGloss = null;
      render(); window.scrollTo(0, 0); return;
    }
    if (action === 'gloss') {
      activeGloss = activeGloss === id ? null : id;
      glossOpen = true;
      render();
      root.querySelector('.vocab-chip[data-id="' + CSS.escape(id) + '"]')?.focus({ preventScroll: true });
      return;
    }
    if (!state) return;
    const prevIndex = state.index;
    const prevDone = state.done;
    state = M.apply(state, { type: action, id });
    if (state.index !== prevIndex || state.done !== prevDone || action === 'explore') {
      glossOpen = false;
      activeGloss = null;
    }
    render();
    if (action === 'next') window.scrollTo(0, 0);
    else if (action === 'explore') root.querySelector('[data-action="explore"][aria-pressed="true"]')?.focus({ preventScroll: true });
    else if (state.solved) root.querySelector('[data-action="next"]')?.focus({ preventScroll: true });
  });

  render();
})();
