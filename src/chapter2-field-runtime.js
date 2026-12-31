/* Multi-step B2 reading workbench for Chapter 2 Council & Border field stages. */
(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  const SIGN_CAPTIONS = Object.freeze({
    ben: { term: '本', desc: '이 문서를 작성하는 자기 쪽(바로 이곳·우리)' },
    gai: { term: '該', desc: '앞 문장에서 이미 말한 바로 그 대상' },
    qi: { term: '其', desc: '앞 대상 가운데 그 일부나 속성' },
    ci: { term: '此', desc: '앞 문장·사정 전체를 하나로 묶어 받음' },
    yinci: { term: '因此', desc: '앞 사정 전체를 근거로 끌어낸 공식 결론' },
    qianzhe: { term: '前者', desc: '앞에 나란히 나온 두 방안 중 앞쪽(①)' },
    houzhe: { term: '後者', desc: '앞에 나란히 나온 두 방안 중 뒤쪽(②)' },
    ciwai: { term: '此外', desc: '앞 내용 바깥에 덧붙는 추가 조건·정보' },
    xianzhi: { term: '限制', desc: '전부 막는 것이 아니라 정해진 구간·대상만 제한' },
    muqian: { term: '目前', desc: '앞으로 바뀔 수 있는 지금 이 시점 기준' },
    zanshi: { term: '暫時', desc: '영구가 아니라 끝이 정해지지 않은 임시 기간' }
  });

  function renderHighlightedText(text, focusTerms = [], evidenceQuotes = []) {
    const str = String(text ?? '');
    const marks = [];
    function collect(phrases, cls) {
      const sorted = [...(phrases || [])].filter(Boolean).sort((a, b) => b.length - a.length);
      for (const phrase of sorted) {
        let from = 0;
        while (from < str.length) {
          const idx = str.indexOf(phrase, from);
          if (idx < 0) break;
          const end = idx + phrase.length;
          if (!marks.some(m => idx < m.end && end > m.start)) {
            marks.push({ start: idx, end, cls });
          }
          from = end;
        }
      }
    }
    collect(evidenceQuotes, 'fieldEvidenceHit');
    collect(focusTerms, 'fieldTermMark');
    if (!marks.length) return esc(str);
    marks.sort((a, b) => a.start - b.start);
    let out = '';
    let pos = 0;
    for (const m of marks) {
      if (m.start > pos) out += esc(str.slice(pos, m.start));
      out += `<mark class="${m.cls}">${esc(str.slice(m.start, m.end))}</mark>`;
      pos = m.end;
    }
    if (pos < str.length) out += esc(str.slice(pos));
    return out;
  }

  function flowSignSvg(sign) {
    if (!sign || !globalThis.FlowSigns || typeof globalThis.FlowSigns.svg !== 'function') return '';
    return globalThis.FlowSigns.svg(sign, { mini: true });
  }

  function isStepSolved(step, answer) {
    if (step.kind === 'perspective-compare') return answer === 'compared';
    return answer === step.answer;
  }

  function start(entry, incomingDraft, callbacks) {
    TacticalGame.showView('field');
    const root = $('fieldView');
    const draft = Chapter2Fields.upgradeDraft(entry, incomingDraft);
    const total = entry.steps.length;

    let current = Number.isInteger(draft.step) ? draft.step : draft.answers.findIndex((ans, i) => !isStepSolved(entry.steps[i], ans));
    if (current < 0 || current >= total) current = 0;
    draft.step = current;

    const firstStep = entry.steps[current];
    let activeTab = firstStep.kind === 'perspective-compare' ? firstStep.tabs[0].id : null;
    if (firstStep.kind === 'perspective-compare') {
      const viewed = new Set(Array.isArray(draft.viewedTabs) ? draft.viewedTabs : []);
      viewed.add(activeTab);
      draft.viewedTabs = [...viewed];
    }
    callbacks.save(draft);

    let picked = isStepSolved(firstStep, draft.answers[current]) ? draft.answers[current] : null;
    let helpOpen = false;

    function goToStep(index) {
      current = index;
      draft.step = index;
      const step = entry.steps[current];
      if (step.kind === 'perspective-compare') {
        activeTab = step.tabs[0].id;
        const viewed = new Set(Array.isArray(draft.viewedTabs) ? draft.viewedTabs : []);
        viewed.add(activeTab);
        draft.viewedTabs = [...viewed];
      } else {
        activeTab = null;
      }
      picked = isStepSolved(step, draft.answers[current]) ? draft.answers[current] : null;
      helpOpen = false;
      callbacks.save(draft);
      render();
      window.scrollTo(0, 0);
    }

    function renderHelpDrawer(sourceIds, hints) {
      const hintItems = (hints || []).map(([zh, pron, ko]) =>
        `<li><strong lang="zh-Hant">${esc(zh)}</strong><span class="fieldHintPron">${esc(pron)}</span><span class="fieldHintKo">${esc(ko)}</span></li>`
      ).join('');
      const readingBlocks = sourceIds.map(id => {
        const src = entry.sources[id];
        const reading = entry.readings[id];
        if (!src) return '';
        return `<div class="fieldHelpSource">
          <small>${esc(src[0])}</small>
          <p class="fieldReading">${esc(reading || '')}</p>
          <p class="fieldHelpKo">${esc(src[2])}</p>
        </div>`;
      }).join('');
      return `<details id="fieldHelp" class="fieldHelp"${helpOpen ? ' open' : ''}>
        <summary>어휘 · 주음 · 해석 보기</summary>
        <div class="fieldHelpBody">
          ${hintItems ? `<div class="fieldHelpSection"><small>핵심 · 낯선 어휘</small><ul class="fieldHintList">${hintItems}</ul></div>` : ''}
          <div class="fieldHelpSection">${readingBlocks}</div>
        </div>
      </details>`;
    }

    function renderRevealSigns(signIds) {
      if (!Array.isArray(signIds) || !signIds.length) return '';
      return `<section class="fieldSignReveal" aria-label="문장 표지 도식">
        <div class="fieldSignGrid">
          ${signIds.map(sign => {
            const info = SIGN_CAPTIONS[sign] || { term: sign, desc: '' };
            return `<figure class="fieldSignCard">
              ${flowSignSvg(sign)}
              <figcaption><strong lang="zh-Hant">${esc(info.term)}</strong><span>${esc(info.desc)}</span></figcaption>
            </figure>`;
          }).join('')}
        </div>
      </section>`;
    }

    function renderStepNav() {
      const firstUnsolved = entry.steps.findIndex((s, i) => !isStepSolved(s, draft.answers[i]));
      const maxReachable = firstUnsolved < 0 ? total - 1 : Math.max(firstUnsolved, current);
      return `<nav class="fieldSteps" aria-label="진행 단계">
        ${entry.steps.map((s, i) => {
          const solved = isStepSolved(s, draft.answers[i]);
          const locked = i > maxReachable;
          const active = i === current;
          const cls = ['fieldStepBtn', active ? 'is-active' : '', solved ? 'is-done' : ''].filter(Boolean).join(' ');
          return `<button type="button" class="${cls}" data-step="${i}" ${active ? 'aria-current="step"' : ''} ${locked ? 'disabled' : ''}>${solved && !active ? '✓' : i + 1}</button>`;
        }).join('')}
      </nav>`;
    }

    function render() {
      const step = entry.steps[current];
      const solved = isStepSolved(step, draft.answers[current]);
      let bodyHtml = '';

      if (step.kind === 'perspective-compare') {
        const tab = step.tabs.find(t => t.id === activeTab) || step.tabs[0];
        activeTab = tab.id;
        const viewed = new Set(Array.isArray(draft.viewedTabs) ? draft.viewedTabs : [tab.id]);
        const unviewed = step.tabs.find(t => !viewed.has(t.id));
        const allViewed = !unviewed;
        const src = entry.sources[tab.sourceId];

        bodyHtml = `
          <section class="fieldWork fieldCompare">
            <h2 class="fieldPrompt">${esc(step.prompt)}</h2>
            <div class="fieldTabs" role="tablist" aria-label="작성자 시점 비교">
              ${step.tabs.map(t => {
                const isActive = t.id === tab.id;
                const isSeen = viewed.has(t.id);
                return `<button type="button" class="fieldTab${isSeen ? ' is-seen' : ''}" data-tab="${esc(t.id)}" role="tab" aria-selected="${isActive}" aria-pressed="${isActive}">
                  <span>${esc(t.label)}</span>${isSeen ? '<span class="fieldTabMark" aria-hidden="true">✓</span>' : ''}
                </button>`;
              }).join('')}
            </div>
            <article class="fieldSource fieldCompareDoc">
              <small>${esc(tab.author)}</small>
              <p class="fieldZh" lang="zh-Hant">${renderHighlightedText(src[1], tab.focusTerms, [])}</p>
            </article>
            <div class="fieldSignGrid">
              ${tab.signs.map(item => `<figure class="fieldSignCard">
                ${flowSignSvg(item.sign)}
                <figcaption><strong lang="zh-Hant">${esc(item.term)}</strong><span>${item.desc}</span></figcaption>
              </figure>`).join('')}
            </div>
            <div class="fieldActions">
              <button type="button" id="fieldNext" class="fieldNextBtn">${esc(allViewed ? step.readyLabel : unviewed.switchLabel)}</button>
            </div>
            ${renderHelpDrawer([tab.sourceId], tab.hints)}
          </section>`;
      } else {
        const evidenceMap = {};
        if (picked) {
          let list = [];
          if (step.kind === 'in-text-tap') {
            list = step.evidence?.[picked] || [];
          } else {
            const chosen = step.choices.find(c => c.id === picked);
            list = chosen?.evidence || [];
          }
          for (const item of list) {
            (evidenceMap[item.sourceId] ||= []).push(...item.quotes);
          }
        }

        const blocksHtml = step.blocks.map(block => {
          const src = entry.sources[block.sourceId];
          const quotes = evidenceMap[block.sourceId] || [];
          const cardCls = block.role === 'case' ? 'fieldSource fieldCaseCard' : 'fieldSource';
          let textHtml = '';
          if (Array.isArray(block.segments)) {
            textHtml = block.segments.map(seg => {
              if (!seg.id) {
                return renderHighlightedText(seg.text, block.focusTerms || [], quotes);
              }
              const isSelected = picked === seg.id;
              const isGood = solved && seg.id === step.answer;
              const isWrong = isSelected && seg.id !== step.answer;
              const segCls = ['fieldSegBtn', isGood ? 'good' : '', isWrong ? 'wrong-pick' : ''].filter(Boolean).join(' ');
              return `<button type="button" class="${segCls}" data-choice="${esc(seg.id)}" aria-pressed="${isSelected}" ${solved ? 'disabled' : ''}>${esc(seg.text)}</button>`;
            }).join('');
          } else {
            textHtml = renderHighlightedText(src[1], block.focusTerms || [], quotes);
          }
          return `<article class="${cardCls}" data-source="${esc(block.sourceId)}">
            <small>${esc(src[0])}</small>
            <p class="${Array.isArray(block.segments) ? 'fieldZh fieldSegParagraph' : 'fieldZh'}" lang="zh-Hant">${textHtml}</p>
          </article>`;
        }).join('');

        let choicesHtml = '';
        if (step.kind === 'case-judge') {
          choicesHtml = `<div class="fieldChoices">
            ${step.choices.map(c => {
              const isSelected = picked === c.id;
              const isGood = solved && c.id === step.answer;
              const isWrong = isSelected && c.id !== step.answer;
              const cls = ['fieldChoice', isGood ? 'good' : '', isWrong ? 'wrong-pick' : ''].filter(Boolean).join(' ');
              return `<button type="button" class="${cls}" data-choice="${esc(c.id)}" aria-pressed="${isSelected}" lang="zh-Hant" ${solved ? 'disabled' : ''}>${esc(c.label)}</button>`;
            }).join('')}
          </div>`;
        }

        let feedbackText = '';
        if (picked) {
          if (step.kind === 'in-text-tap') {
            feedbackText = step.feedback?.[picked] || '';
          } else {
            feedbackText = step.choices.find(c => c.id === picked)?.feedback || '';
          }
        }
        const isCorrectPick = picked === step.answer;
        const feedbackHtml = feedbackText
          ? `<div class="fieldFeedback ${isCorrectPick ? 'good' : 'wrong'}" role="status">
              <strong>${isCorrectPick ? '확인 완료' : '원문을 다시 살펴보세요'}</strong>
              <p>${esc(feedbackText)}</p>
            </div>`
          : `<div class="fieldFeedback fieldFeedbackEmpty" role="status" aria-live="polite"></div>`;

        const nextLabel = current === total - 1 ? '기록 마치기' : '다음으로';
        const actionsHtml = solved
          ? `<div class="fieldActions"><button type="button" id="fieldNext" class="fieldNextBtn">${nextLabel}</button></div>`
          : '';

        bodyHtml = `
          <div class="fieldBlocks">${blocksHtml}</div>
          <section class="fieldWork">
            <h2 class="fieldPrompt">${esc(step.prompt)}</h2>
            ${choicesHtml}
            ${feedbackHtml}
            ${solved ? renderRevealSigns(step.revealSigns) : ''}
            ${actionsHtml}
            ${renderHelpDrawer(step.blocks.map(b => b.sourceId), step.hints)}
          </section>`;
      }

      root.innerHTML = `
        <header class="fieldTopbar">
          <div class="fieldPlace">
            <span>${esc(entry.placeKo)} · ${esc(entry.number || '01')}</span>
            <span class="fieldProgress">${current + 1} / ${total}</span>
          </div>
          <button type="button" id="fieldLeave">월드맵</button>
          <button type="button" id="fieldMenu" class="iconbtn" data-flow-menu aria-label="여행 메뉴">☰</button>
        </header>
        ${renderStepNav()}
        <h1>${esc(entry.title)}</h1>
        ${bodyHtml}`;

      root.dataset.stage = entry.id;
      root.dataset.step = step.id;

      $('fieldLeave').onclick = callbacks.leave;
      $('fieldMenu').onclick = () => GameFlow.showMenu();

      root.querySelectorAll('[data-step]').forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.step);
          if (idx !== current) goToStep(idx);
        };
      });

      const helpEl = $('fieldHelp');
      if (helpEl) {
        helpEl.addEventListener('toggle', () => { helpOpen = helpEl.open; });
      }

      if (step.kind === 'perspective-compare') {
        root.querySelectorAll('[data-tab]').forEach(btn => {
          btn.onclick = () => {
            activeTab = btn.dataset.tab;
            const viewed = new Set(Array.isArray(draft.viewedTabs) ? draft.viewedTabs : []);
            viewed.add(activeTab);
            draft.viewedTabs = [...viewed];
            helpOpen = false;
            callbacks.save(draft);
            render();
          };
        });
        $('fieldNext').onclick = () => {
          const viewed = new Set(Array.isArray(draft.viewedTabs) ? draft.viewedTabs : []);
          const unviewed = step.tabs.find(t => !viewed.has(t.id));
          if (unviewed) {
            activeTab = unviewed.id;
            viewed.add(activeTab);
            draft.viewedTabs = [...viewed];
            helpOpen = false;
            callbacks.save(draft);
            render();
            return;
          }
          draft.answers[current] = 'compared';
          if (current < total - 1) {
            goToStep(current + 1);
          } else {
            callbacks.save(draft);
            callbacks.finish(draft);
          }
        };
      } else {
        root.querySelectorAll('[data-choice]').forEach(btn => {
          btn.onclick = () => {
            if (isStepSolved(step, draft.answers[current])) return;
            const choiceId = btn.dataset.choice;
            picked = choiceId;
            if (choiceId === step.answer) {
              draft.answers[current] = choiceId;
              callbacks.save(draft);
            }
            render();
          };
        });
        const nextBtn = $('fieldNext');
        if (nextBtn) {
          nextBtn.onclick = () => {
            if (current < total - 1) {
              goToStep(current + 1);
              return;
            }
            const incomplete = entry.steps.findIndex((s, i) => !isStepSolved(s, draft.answers[i]));
            if (incomplete >= 0) {
              goToStep(incomplete);
              return;
            }
            callbacks.finish(draft);
          };
        }
      }
    }

    render();
    window.scrollTo(0, 0);
  }

  globalThis.Chapter2FieldRuntime = { start };
})();
