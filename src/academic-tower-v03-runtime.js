/* Academic Tower v0.3 Reading Engine (config.kind === 'reading-v03').
   Pure state machine, config validator, and mobile workbench renderer.
   Ported from tower-reading-v03-pilot (Layout A, text-first progressive reveal, zero spoilers). */
(() => {
  'use strict';

  const KIND = 'reading-v03';
  const SUPPORTED_TASK_KINDS = Object.freeze(['contrast-lab', 'forward-clause', 'in-text-scope', 'reading']);
  const HANGUL_RE = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
  const HAN_RE = /[\u4e00-\u9fff]/;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  const variantId = (v, idx) => String(v?.id ?? v?.label ?? v?.word ?? idx);
  const variantLabel = v => String(v?.label ?? v?.word ?? '');
  const variantMeaning = v => String(v?.meaning ?? v?.meaningKo ?? '');
  const variantNote = v => String(v?.flowNote ?? v?.note ?? '');
  const variantSentence = v => String(v?.sentence ?? v?.sentenceZh ?? '');
  const taskPrefix = t => String(t?.prefix ?? t?.prefixZh ?? '');
  const taskParagraph = t => String(t?.paragraph ?? t?.paragraphZh ?? '');
  const taskQuestion = t => String(t?.question ?? t?.questionKo ?? '');
  const taskResult = t => String(t?.result ?? t?.resultKo ?? '');
  const optionText = o => String(o?.textZh ?? o?.text ?? '');
  const optionFeedback = o => String(o?.feedbackKo ?? o?.feedback ?? '');
  const glossWord = g => String(g?.word ?? g?.zh ?? '');
  const glossMeaning = g => String(g?.meaningKo ?? g?.meaning ?? '');
  const glossHint = g => String(g?.inferHintKo ?? g?.hintKo ?? g?.hint ?? '');

  function glossListFor(task, variantIndex = 0) {
    if (!task) return [];
    if (task.kind === 'contrast-lab') {
      const variants = Array.isArray(task.variants) ? task.variants : [];
      const v = variants[variantIndex] || variants[0];
      const raw = v?.gloss ?? v?.glosses;
      return Array.isArray(raw) ? raw : [];
    }
    const raw = task.gloss ?? task.glosses;
    return Array.isArray(raw) ? raw : [];
  }

  function highlight(str, markers) {
    const text = String(str ?? '');
    if (!Array.isArray(markers) || !markers.length) return esc(text);
    const sorted = [...markers].filter(Boolean).sort((a, b) => b.length - a.length);
    if (!sorted.length) return esc(text);
    let out = '';
    let i = 0;
    while (i < text.length) {
      const hit = sorted.find(m => text.startsWith(m, i));
      if (hit) {
        out += '<mark>' + esc(hit) + '</mark>';
        i += hit.length;
      } else {
        out += esc(text[i]);
        i += 1;
      }
    }
    return out;
  }

  function flowSignSvg(sign, opts = {}) {
    if (!sign || !globalThis.FlowSigns || typeof globalThis.FlowSigns.svg !== 'function') return '';
    return globalThis.FlowSigns.svg(sign, opts);
  }

  function resolveVariantIndex(task, value) {
    const variants = Array.isArray(task?.variants) ? task.variants : [];
    if (!variants.length) return -1;
    if (typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < variants.length) {
      return value;
    }
    const str = String(value ?? '');
    const byId = variants.findIndex((v, idx) => variantId(v, idx) === str || variantLabel(v) === str);
    if (byId >= 0) return byId;
    if (/^\d+$/.test(str)) {
      const n = Number(str);
      if (n >= 0 && n < variants.length) return n;
    }
    return -1;
  }

  function createState(config) {
    return {
      kind: KIND,
      schemaVersion: config?.schemaVersion ?? 1,
      index: 0,
      variant: 0,
      attempted: false,
      selected: null,
      solved: false,
      last: null,
      glossOpen: false,
      activeGloss: null,
      done: false
    };
  }

  function isValidSelection(task, selected) {
    if (selected === null) return true;
    if (typeof selected !== 'string' || !task) return false;
    if (task.kind === 'forward-clause' || task.kind === 'reading') {
      return Array.isArray(task.options) && task.options.some(o => o.id === selected);
    }
    if (task.kind === 'in-text-scope') {
      return Array.isArray(task.segments) && task.segments.some(seg => seg.id && seg.id === selected);
    }
    return false;
  }

  function isValidState(state, config) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return false;
    if (!config || config.kind !== KIND || !Array.isArray(config.tasks) || !config.tasks.length) return false;
    const expectedSchema = config.schemaVersion ?? 1;
    if (state.kind !== KIND || state.schemaVersion !== expectedSchema) return false;
    if (!Number.isInteger(state.index) || state.index < 0 || state.index >= config.tasks.length) return false;
    const task = config.tasks[state.index];
    if (!Number.isInteger(state.variant) || state.variant < 0) return false;
    if (task.kind === 'contrast-lab') {
      const count = Array.isArray(task.variants) ? task.variants.length : 0;
      if (count > 0 && state.variant >= count) return false;
    }
    if (typeof state.attempted !== 'boolean' || typeof state.solved !== 'boolean' ||
        typeof state.glossOpen !== 'boolean' || typeof state.done !== 'boolean') return false;
    if (!isValidSelection(task, state.selected)) return false;
    if (state.activeGloss !== null && typeof state.activeGloss !== 'string') return false;
    if (state.last !== null) {
      if (!state.last || typeof state.last !== 'object' || Array.isArray(state.last) ||
          typeof state.last.correct !== 'boolean' || typeof state.last.feedback !== 'string') {
        return false;
      }
    }
    if (state.done && state.index !== config.tasks.length - 1) return false;
    return true;
  }

  function normalizeState(state, config) {
    const fresh = createState(config);
    if (!config || config.kind !== KIND || !Array.isArray(config.tasks) || !config.tasks.length) return fresh;
    if (!state || typeof state !== 'object' || Array.isArray(state)) return fresh;
    const expectedSchema = config.schemaVersion ?? 1;
    if (state.kind !== KIND || state.schemaVersion !== expectedSchema) return fresh;

    const tasks = config.tasks;
    const index = Number.isInteger(state.index) && state.index >= 0 && state.index < tasks.length
      ? state.index
      : 0;
    const task = tasks[index];

    let variant = 0;
    if (task.kind === 'contrast-lab') {
      const resolved = resolveVariantIndex(task, state.variant);
      variant = resolved >= 0 ? resolved : 0;
    }

    const selected = isValidSelection(task, state.selected) ? state.selected : null;
    const isFinal = index === tasks.length - 1;
    const done = Boolean(state.done) && isFinal;
    const solved = task.kind === 'contrast-lab' ? false : Boolean(state.solved || done);
    const attempted = task.kind === 'contrast-lab' ? false : Boolean(state.attempted || solved);

    let last = null;
    if (state.last && typeof state.last === 'object' && !Array.isArray(state.last) &&
        typeof state.last.correct === 'boolean' && typeof state.last.feedback === 'string') {
      last = { correct: state.last.correct, feedback: state.last.feedback };
    } else if (solved) {
      last = { correct: true, feedback: taskResult(task) };
    }

    const glosses = glossListFor(task, variant);
    const glossOpen = Boolean(state.glossOpen) && glosses.length > 0;
    const activeGloss = glossOpen && typeof state.activeGloss === 'string' &&
      glosses.some(g => glossWord(g) === state.activeGloss)
      ? state.activeGloss
      : null;

    return {
      kind: KIND,
      schemaVersion: expectedSchema,
      index,
      variant,
      attempted,
      selected,
      solved,
      last,
      glossOpen,
      activeGloss,
      done
    };
  }

  function applyAction(state, config, actionType, value) {
    const type = typeof actionType === 'object' && actionType !== null ? actionType.type : actionType;
    const val = typeof actionType === 'object' && actionType !== null ? actionType.value : value;
    const next = normalizeState(state, config);
    const tasks = config?.tasks || [];
    const task = tasks[next.index];
    if (!task || !type) return { changed: false, state: next, correct: null, feedback: '' };

    if (type === 'v03-toggle-gloss') {
      const glosses = glossListFor(task, next.variant);
      if (!glosses.length) return { changed: false, state: next, correct: null, feedback: '' };
      const targetOpen = val === 'open' ? true : val === 'close' ? false : !next.glossOpen;
      if (next.glossOpen === targetOpen) return { changed: false, state: next, correct: null, feedback: '' };
      next.glossOpen = targetOpen;
      if (!next.glossOpen) next.activeGloss = null;
      return { changed: true, state: next, correct: null, feedback: '' };
    }

    if (type === 'v03-gloss') {
      const glosses = glossListFor(task, next.variant);
      const key = String(val ?? '');
      if (!glosses.some(g => glossWord(g) === key)) {
        return { changed: false, state: next, correct: null, feedback: '' };
      }
      next.glossOpen = true;
      next.activeGloss = next.activeGloss === key ? null : key;
      return { changed: true, state: next, correct: null, feedback: '' };
    }

    if (type === 'v03-next') {
      if (task.kind !== 'contrast-lab' && !next.solved) {
        return { changed: false, state: next, correct: null, feedback: '' };
      }
      if (next.index + 1 >= tasks.length) {
        if (next.done) return { changed: false, state: next, correct: null, feedback: '' };
        next.done = true;
        return { changed: true, state: next, correct: null, feedback: '' };
      }
      return {
        changed: true,
        state: {
          ...createState(config),
          index: next.index + 1
        },
        correct: null,
        feedback: ''
      };
    }

    if (task.kind === 'contrast-lab') {
      if (type === 'v03-explore') {
        const idx = resolveVariantIndex(task, val);
        if (idx < 0 || idx === next.variant) {
          return { changed: false, state: next, correct: null, feedback: '' };
        }
        next.variant = idx;
        next.glossOpen = false;
        next.activeGloss = null;
        return { changed: true, state: next, correct: null, feedback: '' };
      }
      return { changed: false, state: next, correct: null, feedback: '' };
    }

    if (next.solved || next.done) {
      return { changed: false, state: next, correct: null, feedback: '' };
    }

    if ((task.kind === 'forward-clause' || task.kind === 'reading') && type === 'v03-answer') {
      const opt = (task.options || []).find(o => o.id === val);
      if (!opt) return { changed: false, state: next, correct: null, feedback: '' };
      const correct = opt.id === task.answer;
      const feedback = correct ? taskResult(task) : optionFeedback(opt);
      next.attempted = true;
      next.selected = opt.id;
      next.solved = correct;
      next.last = { correct, feedback };
      return { changed: true, state: next, correct, feedback };
    }

    if (task.kind === 'in-text-scope') {
      if (type === 'v03-select-clause') {
        const seg = (task.segments || []).find(x => x.id && x.id === val);
        if (!seg) return { changed: false, state: next, correct: null, feedback: '' };
        if (next.selected === seg.id && !next.last) {
          return { changed: false, state: next, correct: null, feedback: '' };
        }
        next.selected = seg.id;
        next.last = null;
        return { changed: true, state: next, correct: null, feedback: '' };
      }
      if (type === 'v03-check-clause' && next.selected) {
        const seg = (task.segments || []).find(x => x.id && x.id === next.selected);
        if (!seg) return { changed: false, state: next, correct: null, feedback: '' };
        const correct = seg.id === task.answer;
        const feedback = correct ? taskResult(task) : optionFeedback(seg);
        next.attempted = true;
        next.solved = correct;
        next.last = { correct, feedback };
        return { changed: true, state: next, correct, feedback };
      }
    }

    return { changed: false, state: next, correct: null, feedback: '' };
  }

  function isSolved(state, config) {
    if (!isValidState(state, config)) return false;
    if (state.done) return true;
    return state.index === config.tasks.length - 1 && state.solved === true;
  }

  function validateConfig(config, stage) {
    const errors = [];
    if (!config || typeof config !== 'object') {
      return { ok: false, errors: ['config must be an object'] };
    }
    if (config.kind !== KIND) {
      errors.push(`config.kind must be "${KIND}"`);
    }
    const tasks = Array.isArray(config.tasks) ? config.tasks : [];
    if (tasks.length < 2) {
      errors.push('config.tasks must contain at least 2 tasks');
      return { ok: false, errors };
    }
    if (tasks[0].kind !== 'contrast-lab') {
      errors.push('first task must be contrast-lab');
    }
    if (tasks[tasks.length - 1].kind !== 'reading') {
      errors.push('final task must be reading');
    }

    const terms = Array.isArray(config.terms) ? config.terms
      : (Array.isArray(stage?.words) ? stage.words : null);
    const firstVariants = Array.isArray(tasks[0].variants) ? tasks[0].variants : [];
    if (terms) {
      if (firstVariants.length !== terms.length) {
        errors.push(`contrast-lab variants (${firstVariants.length}) must match terms count (${terms.length})`);
      }
      const variantLabels = new Set(firstVariants.map(v => variantLabel(v)));
      for (const term of terms) {
        if (!variantLabels.has(term)) {
          errors.push(`contrast-lab missing variant for term "${term}"`);
        }
      }
    }

    const leakTerms = new Set();
    for (const term of terms || []) if (term) leakTerms.add(term);
    for (const v of firstVariants) {
      const lbl = variantLabel(v);
      if (lbl) leakTerms.add(lbl);
    }

    const seenIds = new Set();
    const hasSignFn = globalThis.FlowSigns && typeof globalThis.FlowSigns.has === 'function';

    for (const t of tasks) {
      if (!t || typeof t !== 'object') {
        errors.push('task must be an object');
        continue;
      }
      if (!t.id || typeof t.id !== 'string') {
        errors.push('task missing string id');
      } else if (seenIds.has(t.id)) {
        errors.push(`duplicate task id "${t.id}"`);
      } else {
        seenIds.add(t.id);
      }

      if (!SUPPORTED_TASK_KINDS.includes(t.kind)) {
        errors.push(`unsupported task kind "${t.kind}" in ${t.id || '(unnamed)'}`);
        continue;
      }

      if (t.kind === 'contrast-lab') {
        const variants = Array.isArray(t.variants) ? t.variants : [];
        if (variants.length < 2) errors.push(`${t.id}: contrast-lab needs >= 2 variants`);
        for (const v of variants) {
          const vKey = `${t.id}:${variantId(v, '?')}`;
          if (!v.sign || (hasSignFn && !globalThis.FlowSigns.has(v.sign))) {
            errors.push(`${vKey}: invalid or missing sign "${v.sign || ''}"`);
          }
          const sentence = variantSentence(v);
          if (!sentence) errors.push(`${vKey}: missing sentence`);
          if (!Array.isArray(v.markers) || !v.markers.length) {
            errors.push(`${vKey}: missing markers`);
          } else {
            for (const m of v.markers) {
              if (!m || !sentence.includes(m)) {
                errors.push(`${vKey}: marker "${m}" not found in sentence`);
              }
            }
          }
        }
      } else if (t.kind === 'forward-clause' || t.kind === 'reading') {
        const opts = Array.isArray(t.options) ? t.options : [];
        if (opts.length < 2) errors.push(`${t.id}: needs >= 2 options`);
        if (!opts.some(o => o.id === t.answer)) errors.push(`${t.id}: answer "${t.answer}" not found in options`);
        if (t.kind === 'forward-clause') {
          if (!t.sign || (hasSignFn && !globalThis.FlowSigns.has(t.sign))) {
            errors.push(`${t.id}: invalid or missing sign "${t.sign || ''}"`);
          }
          const prefix = taskPrefix(t);
          if (!prefix) errors.push(`${t.id}: missing prefix`);
          if (!Array.isArray(t.markers) || !t.markers.length) {
            errors.push(`${t.id}: missing prefix markers`);
          } else {
            for (const m of t.markers) {
              if (!m || !prefix.includes(m)) {
                errors.push(`${t.id}: marker "${m}" not found in prefix`);
              }
            }
          }
        } else if (!taskParagraph(t)) {
          errors.push(`${t.id}: missing paragraph`);
        }

        for (const o of opts) {
          const text = optionText(o);
          if (!text) {
            errors.push(`${t.id}/${o.id}: missing Chinese option text`);
          } else {
            if (HANGUL_RE.test(text)) errors.push(`${t.id}/${o.id}: Chinese option contains Hangul`);
            if (!HAN_RE.test(text)) errors.push(`${t.id}/${o.id}: Chinese option missing Han characters`);
          }
          if (o.id !== t.answer && !optionFeedback(o)) {
            errors.push(`${t.id}/${o.id}: wrong option missing feedbackKo`);
          }
        }
      } else if (t.kind === 'in-text-scope') {
        if (!t.sign || (hasSignFn && !globalThis.FlowSigns.has(t.sign))) {
          errors.push(`${t.id}: invalid or missing sign "${t.sign || ''}"`);
        }
        const segments = Array.isArray(t.segments) ? t.segments : [];
        const selectable = segments.filter(seg => seg && seg.id);
        if (selectable.length < 2) errors.push(`${t.id}: needs >= 2 selectable segments`);
        if (!selectable.some(seg => seg.id === t.answer)) {
          errors.push(`${t.id}: answer "${t.answer}" not found in selectable segments`);
        }
        for (const seg of selectable) {
          if (seg.id !== t.answer && !optionFeedback(seg)) {
            errors.push(`${t.id}/${seg.id}: wrong segment missing feedbackKo`);
          }
        }
      }

      if (t.kind !== 'contrast-lab') {
        const promptSurface = `${taskQuestion(t)} ${t.promptHint || ''}`;
        const taskLeakSet = new Set(leakTerms);
        if (Array.isArray(t.markers)) {
          for (const m of t.markers) if (m) taskLeakSet.add(m);
        }
        for (const marker of taskLeakSet) {
          if (promptSurface.includes(marker)) {
            errors.push(`${t.id}: question leaks target marker "${marker}"`);
          }
        }
      }
    }

    return { ok: errors.length === 0, errors };
  }

  function renderGlossDrawer(glosses, state) {
    if (!Array.isArray(glosses) || !glosses.length) return '';
    const picked = state.glossOpen
      ? (glosses.find(g => glossWord(g) === state.activeGloss) || null)
      : null;
    const chips = state.glossOpen
      ? '<div class="v03GlossChips">' + glosses.map(g => {
          const w = glossWord(g);
          return '<button type="button" class="v03GlossChip" lang="zh-Hant"' +
            ' data-academic-action="v03-gloss" data-value="' + esc(w) + '"' +
            ' aria-pressed="' + (picked ? glossWord(picked) === w : false) + '">' +
            esc(w) + '</button>';
        }).join('') + '</div>'
      : '';
    const detail = picked
      ? '<p class="v03GlossDetail">' +
          '<strong lang="zh-Hant">' + esc(glossWord(picked)) + '</strong>' +
          (picked.pron ? '<small class="v03GlossPron">' + esc(picked.pron) + '</small>' : '') +
          '<span>' + esc(glossMeaning(picked)) + '</span>' +
          (glossHint(picked) ? '<small class="v03GlossHint">' + esc(glossHint(picked)) + '</small>' : '') +
        '</p>'
      : '';
    return '<div class="v03GlossDrawer' + (state.glossOpen ? ' is-open' : '') + '">' +
      '<button type="button" class="v03GlossToggle" data-academic-action="v03-toggle-gloss" aria-expanded="' + state.glossOpen + '">' +
        '<span>낯선 말 보기 (' + glosses.length + ')</span>' +
        '<span class="v03GlossState" aria-hidden="true">' + (state.glossOpen ? '접기' : '열기') + '</span>' +
      '</button>' +
      (state.glossOpen ? '<div class="v03GlossBody">' + chips + detail + '</div>' : '') +
    '</div>';
  }

  function renderFeedback(state) {
    if (!state.last || !state.last.feedback) return '';
    return '<div role="status" aria-live="polite" class="v03Feedback' + (state.last.correct ? '' : ' wrong') + '">' +
      '<strong>' + (state.last.correct ? '✓' : '다시 살펴보자') + '</strong>' +
      '<span>' + esc(state.last.feedback) + '</span>' +
    '</div>';
  }

  function renderContrastLab(task, state) {
    const variants = Array.isArray(task.variants) ? task.variants : [];
    const v = variants[state.variant] || variants[0];
    if (!v) return '';
    const tabs = variants.map((item, idx) =>
      '<button type="button" class="v03Tab" lang="zh-Hant" data-academic-action="v03-explore"' +
        ' data-value="' + esc(variantId(item, idx)) + '" aria-pressed="' + (idx === state.variant) + '">' +
        esc(variantLabel(item)) +
      '</button>'
    ).join('');
    const note = variantNote(v);
    return '<div class="v03Tabs" role="group" aria-label="표지어 비교" style="--v03-tab-count:' + variants.length + '">' + tabs + '</div>' +
      '<article class="v03Card">' +
        '<div class="v03MeaningBar">' +
          '<span class="v03Meaning">' + esc(variantMeaning(v)) + '</span>' +
          (v.pron ? '<span class="v03Pron">' + esc(v.pron) + '</span>' : '') +
        '</div>' +
        '<div class="v03FlowStage">' +
          flowSignSvg(v.sign) +
          (note ? '<p class="v03FlowNote" aria-live="polite">' + esc(note) + '</p>' : '') +
        '</div>' +
        '<div class="v03PaperBody">' +
          '<p class="v03SourceText" lang="zh-Hant">' + highlight(variantSentence(v), v.markers) + '</p>' +
        '</div>' +
      '</article>' +
      renderGlossDrawer(glossListFor(task, state.variant), state);
  }

  function renderForwardClause(task, state) {
    const right = (task.options || []).find(o => o.id === task.answer);
    const sourceHtml = highlight(taskPrefix(task), task.markers) +
      (state.solved && right
        ? '<span class="v03TailRevealed">' + esc(optionText(right)) + '</span>'
        : '<span class="v03PendingEllipsis">……</span>');
    const signPanel = state.attempted
      ? '<div class="v03FlowStage v03RevealPanel">' + flowSignSvg(task.sign, { pending: !state.solved }) + '</div>'
      : '';
    const optionsHtml = (task.options || []).map(o => {
      const cls = state.solved && o.id === task.answer
        ? ' good'
        : (!state.solved && state.selected === o.id ? ' wrong-pick' : '');
      return '<button type="button" class="v03Option' + cls + '" lang="zh-Hant"' +
        ' data-academic-action="v03-answer" data-value="' + esc(o.id) + '"' +
        ' aria-pressed="' + (state.selected === o.id) + '"' +
        (state.solved ? ' disabled' : '') + '>' +
        '<span class="v03OptPrefix" aria-hidden="true">' + (state.solved && o.id === task.answer ? '✓' : '↳') + '</span>' +
        '<span>' + esc(optionText(o)) + '</span>' +
      '</button>';
    }).join('');
    return '<article class="v03Card">' +
        '<div class="v03PaperBody">' +
          '<p class="v03SourceText" lang="zh-Hant">' + sourceHtml + '</p>' +
        '</div>' +
        signPanel +
      '</article>' +
      '<section class="v03Work">' +
        '<h2 class="v03Question">' + esc(taskQuestion(task)) + '</h2>' +
        '<div class="v03Options">' + optionsHtml + '</div>' +
        renderFeedback(state) +
        renderGlossDrawer(glossListFor(task), state) +
      '</section>';
  }

  function renderInTextScope(task, state) {
    const segments = Array.isArray(task.segments) ? task.segments : [];
    const paragraphHtml = segments.map(seg => {
      if (!seg.id) return esc(seg.text);
      const roleCls = state.solved && seg.role ? ' role-' + esc(seg.role) : '';
      return '<button type="button" class="v03ClauseBtn' + roleCls + '" lang="zh-Hant"' +
        ' data-academic-action="v03-select-clause" data-value="' + esc(seg.id) + '"' +
        ' aria-pressed="' + (state.selected === seg.id) + '"' +
        (state.solved ? ' disabled' : '') + '>' +
        esc(seg.text) +
      '</button>';
    }).join('');
    const legendItems = state.solved
      ? segments.filter(seg => seg.id && seg.roleLabel).map(seg =>
          '<div class="v03LegendItem">' +
            '<span class="v03LegendBadge ' + esc(seg.role || '') + '">' + esc(seg.roleLabel) + '</span>' +
            '<span lang="zh-Hant">' + esc(seg.text) + '</span>' +
          '</div>'
        ).join('')
      : '';
    const legendHtml = legendItems ? '<div class="v03RoleLegend">' + legendItems + '</div>' : '';
    const signPanel = state.attempted
      ? '<div class="v03FlowStage v03RevealPanel">' + flowSignSvg(task.sign) + '</div>'
      : '';
    return '<section class="v03Work v03ScopeHead">' +
        '<h2 class="v03Question">' + esc(taskQuestion(task)) + '</h2>' +
      '</section>' +
      '<article class="v03Card">' +
        '<div class="v03PaperBody">' +
          '<p class="v03ScopeParagraph" lang="zh-Hant">' + paragraphHtml + '</p>' +
          legendHtml +
        '</div>' +
        signPanel +
      '</article>' +
      renderFeedback(state) +
      renderGlossDrawer(glossListFor(task), state);
  }

  function renderReading(task, state) {
    const optionsHtml = (task.options || []).map(o => {
      const cls = state.solved && o.id === task.answer
        ? ' good'
        : (!state.solved && state.selected === o.id ? ' wrong-pick' : '');
      return '<button type="button" class="v03Option' + cls + '" lang="zh-Hant"' +
        ' data-academic-action="v03-answer" data-value="' + esc(o.id) + '"' +
        ' aria-pressed="' + (state.selected === o.id) + '"' +
        (state.solved ? ' disabled' : '') + '>' +
        esc(optionText(o)) +
      '</button>';
    }).join('');
    return '<article class="v03Card">' +
        '<div class="v03PaperBody">' +
          '<p class="v03SourceText v03FinalReading" lang="zh-Hant">' + esc(taskParagraph(task)) + '</p>' +
        '</div>' +
      '</article>' +
      '<section class="v03Work">' +
        '<h2 class="v03Question">' + esc(taskQuestion(task)) + '</h2>' +
        '<div class="v03Options">' + optionsHtml + '</div>' +
        renderFeedback(state) +
        renderGlossDrawer(glossListFor(task), state) +
      '</section>';
  }

  function renderWorkbench(stage, config, state) {
    const s = normalizeState(state, config);
    const tasks = config?.tasks || [];
    const task = tasks[s.index];
    if (!task) return '';
    let body = '';
    if (task.kind === 'contrast-lab') body = renderContrastLab(task, s);
    else if (task.kind === 'forward-clause') body = renderForwardClause(task, s);
    else if (task.kind === 'in-text-scope') body = renderInTextScope(task, s);
    else if (task.kind === 'reading') body = renderReading(task, s);
    const source = task.source ?? (task.kind === 'contrast-lab' ? 'real' : 'village');
    const sourceLabel = source === 'real' ? '현실 예문' : '물길마을 기록';
    return '<div class="v03Workbench" data-v03-kind="' + esc(task.kind) + '">' +
      '<div class="academicCaseProgress v03Progress">' + (s.index + 1) + ' / ' + tasks.length +
        '<span class="v03SourceLabel">' + sourceLabel + '</span></div>' +
      body +
    '</div>';
  }

  function footer(stage, config, state) {
    const s = normalizeState(state, config);
    const tasks = config?.tasks || [];
    const task = tasks[s.index];
    const finishLabel = stage?.completionAction || '연구 마무리';
    if (!task) return '';
    if (isSolved(s, config)) {
      return '<button type="button" id="academicMvpConfirm" class="control academicConfirm" data-academic-action="finish-mvp">' +
        esc(finishLabel) + '</button>';
    }
    if (task.kind === 'contrast-lab') {
      return '<button type="button" id="academicMvpConfirm" class="control academicConfirm" data-academic-action="v03-next">다음으로</button>';
    }
    if (task.kind === 'in-text-scope' && !s.solved) {
      return '<button type="button" id="academicMvpConfirm" class="control academicConfirm" data-academic-action="v03-check-clause"' +
        (s.selected ? '' : ' disabled') + '>확인</button>';
    }
    const isFinal = s.index === tasks.length - 1;
    if (isFinal) {
      return '<button type="button" id="academicMvpConfirm" class="control academicConfirm" data-academic-action="finish-mvp" disabled>' +
        esc(finishLabel) + '</button>';
    }
    return '<button type="button" id="academicMvpConfirm" class="control academicConfirm" data-academic-action="v03-next"' +
      (s.solved ? '' : ' disabled') + '>다음으로</button>';
  }

  function goalHtml(stage, config, state) {
    const s = normalizeState(state, config);
    const task = config?.tasks?.[s.index];
    if (!task) return esc(stage?.subtitle || '');
    if (task.kind === 'contrast-lab') return esc(task.title || stage?.subtitle || '');
    return esc(taskQuestion(task) || stage?.subtitle || '');
  }

  const AcademicTowerV03 = Object.freeze({
    KIND,
    SUPPORTED_TASK_KINDS,
    createState,
    isValidState,
    normalizeState,
    applyAction,
    isSolved,
    validateConfig,
    renderWorkbench,
    footer,
    goalHtml,
    __test: Object.freeze({ highlight, resolveVariantIndex })
  });

  globalThis.AcademicTowerV03 = AcademicTowerV03;
  if (typeof module !== 'undefined' && module.exports) module.exports = AcademicTowerV03;
})();
