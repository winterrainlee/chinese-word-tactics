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
      ? '<p class="vocab-gloss"><strong lang="zh-Hant">' + esc(picked.word) + '</strong><small>' + esc(picked.pron) + '</small> ' + esc(picked.meaningKo) + (picked.inferHintKo ? '<br><small>추론 단서: ' + esc(picked.inferHintKo) + '</small>' : '') + '</p>'
      : '<p class="vocab-gloss"><small>궁금한 단어만 눌러서 확인해 봐. (무료 · 판정 영향 없음)</small></p>';
    return '<details class="vocab-drawer"' + (glossOpen ? ' open' : '') + '>' +
      '<summary><span>어휘 힌트 · 먼저 문맥으로 추론해 보기 (' + glosses.length + ')</span><span>' + (glossOpen ? '접기' : '열기') + '</span></summary>' +
      '<div class="vocab-chips">' + chips + '</div>' + detail +
    '</details>';
  }

  function renderContrastLab(st, t) {
    const v = M.activeVariant(state);
    const tabs = t.variants.map(item =>
      '<button type="button" lang="zh-Hant" data-action="explore" data-id="' + esc(item.id) + '" aria-pressed="' + (item.id === v.id) + '">' + esc(item.label) + '</button>'
    ).join('');
    const axes = v.axes.map(ax =>
      '<div class="axis-card' + (ax.wide ? ' wide' : '') + '"><small>' + esc(ax.label) + '</small><strong>' + esc(ax.value) + '</strong></div>'
    ).join('');
    return header(st.title, st.floorLabel + ' · 경계 대조', (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="lesson">' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<p class="lesson-intro">' + esc(t.intro) + '</p>' +
        '<div class="learn-tabs" role="group" aria-label="표지어 비교">' + tabs + '</div>' +
        '<div class="learn-meta"><span class="pron">' + esc(v.pron) + '</span><span class="meaning">' + esc(v.meaning) + '</span></div>' +
        '<section class="source" aria-label="원문"><span class="caption">대조 원문</span><p lang="zh-Hant">' + highlight(v.sentence, v.markers) + '</p></section>' +
        '<div class="axis-grid">' + axes + '</div>' +
        '<p class="lesson-note" aria-live="polite">' + esc(v.note) + '</p>' +
        renderGlossDrawer(v.glosses) +
        '<button type="button" class="primary" data-action="next">적용으로 넘어가기</button>' +
      '</section>';
  }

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
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓ 흐름이 자연스럽게 이어졌어' : '방향을 다시 살펴보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel + ' · 전방 이어 읽기', (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="source" aria-label="원문"><span class="caption">앞에서부터 이어 읽기</span><p lang="zh-Hant">' + sourceHtml + '</p></section>' +
      '<section class="work">' +
        '<h2>' + esc(t.question) + '</h2>' +
        '<div class="options">' + optionsHtml + '</div>' +
        fb +
        (state.solved ? '<button type="button" class="primary" data-action="next">다음 단계로</button>' : '') +
        renderGlossDrawer(t.glosses) +
      '</section>';
  }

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
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓ 원문 구조를 정확히 짚었어' : '다시 원문 구절을 살펴보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel + ' · 원문 직접 지목', (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="work"><h2>' + esc(t.question) + '</h2>' +
      (state.solved ? '' : '<p class="scope-hint">' + esc(t.promptHint) + '</p>') + '</section>' +
      '<section class="source" aria-label="연속 원문"><span class="caption">원문 구절 직접 탭</span><p class="scope-paragraph" lang="zh-Hant">' + paragraphHtml + '</p>' + legendHtml + '</section>' +
      (!state.solved ? '<button type="button" class="primary" data-action="check-clause"' + (state.selected ? '' : ' disabled') + '>이 구절로 확인</button>' : '') +
      fb +
      (state.solved ? '<button type="button" class="primary" data-action="next">무강조 연속 독해로</button>' : '') +
      renderGlossDrawer(t.glosses);
  }

  function renderReading(st, t) {
    const optionsHtml = t.options.map(o => {
      const cls = state.solved && o.id === t.answer ? 'good' : (!state.solved && state.selected === o.id ? 'wrong-pick' : '');
      return '<button type="button" lang="zh-Hant" data-action="answer" data-id="' + esc(o.id) + '" class="' + cls + '"' + (state.solved ? ' disabled' : '') + '>' + esc(o.textZh) + '</button>';
    }).join('');
    const fb = state.last
      ? '<div role="status" class="feedback ' + (state.last.correct ? '' : 'wrong') + '"><strong>' + (state.last.correct ? '✓ 무강조 연속 독해 완료' : '앞뒤 전환을 다시 확인해 보자') + '</strong>' + esc(state.last.feedback) + '</div>'
      : '';
    return header(st.title, st.floorLabel + ' · 무강조 연속 독해', (state.index + 1) + ' / ' + st.tasks.length) +
      '<section class="source final" aria-label="전체 원문"><span class="caption">표시 없는 B2 후반 원문</span><p lang="zh-Hant">' + esc(t.paragraph) + '</p></section>' +
      '<section class="work">' +
        '<h2>' + esc(t.question) + '</h2>' +
        '<div class="options">' + optionsHtml + '</div>' +
        fb +
        (state.solved ? '<button type="button" class="primary" data-action="next">파일럿 마치기</button>' : '') +
        renderGlossDrawer(t.glosses) +
      '</section>';
  }

  function renderHome() {
    const cards = M.studies.map(st =>
      '<button type="button" class="room" data-action="start" data-study="' + esc(st.id) + '">' +
        '<span class="num">' + esc(st.floorLabel) + '</span>' +
        '<span><strong>' + esc(st.title) + '</strong><span class="terms" lang="zh-Hant">' + esc(st.zh) + '</span><small>' + esc(st.summary) + '</small></span>' +
      '</button>'
    ).join('');
    root.innerHTML =
      '<header><div class="head"><small>學術塔 · B2 후반 직독직해 파일럿 v0.3</small><h1>문장의 방향과 경계</h1></div></header>' +
      '<p class="lead">한국어 문법 분류 대신 <strong>경계 대조 → 중국어 후속절 예측 → 원문 구절 직접 지목 → 무강조 연속 독해</strong> 순으로 직독직해 체감을 검증하는 독립 파일럿입니다.</p>' +
      '<div class="rooms">' + cards + '</div>' +
      '<p class="quiet">본편 저장·해금·기존 v0.2 시험판에 영향을 주지 않아.</p>' +
      '<p style="text-align:center"><a class="compare-link" href="../tower-reading-p1-test/">기존 v0.2 시험판과 비교해 보기 →</a></p>';
  }

  function renderDone(st) {
    root.innerHTML = header(st.title, st.floorLabel) +
      '<section class="complete">' +
        '<h2>파일럿 한 묶음을 마쳤어.</h2>' +
        '<p>직접 플레이해 본 체감을 아래 기준으로 점검해 보자.</p>' +
        '<ul class="checklist">' +
          '<li>한국어 번역기를 안 켜고 중국어 흐름으로 후속 절을 고를 수 있었나?</li>' +
          '<li>비슷한 표지어의 경계 차이가 기존 v0.2보다 선명하게 와닿았나?</li>' +
          '<li>낯선 B2 어휘를 표지어와 문맥 단서로 추론하는 난이도가 적절했나?</li>' +
        '</ul>' +
        '<button type="button" class="primary" data-action="home">파일럿 목록으로</button>' +
        '<button type="button" class="secondary" data-action="start" data-study="' + esc(st.id) + '">같은 묶음 다시 해 보기</button>' +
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
