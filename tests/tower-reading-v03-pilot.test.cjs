'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../tower-reading-v03-pilot/model.js');

test('v0.3 pilot data contract validates cleanly and ends with unassisted reading', () => {
  assert.equal(M.validate(), true);
  assert.equal(M.studies.length, 2);
  for (const st of M.studies) {
    assert.equal(st.tasks[0].kind, 'contrast-lab');
    assert.equal(st.tasks.at(-1).kind, 'reading');
  }
});

for (const st of M.studies) {
  test(`${st.id} supports ungraded contrast exploration, rejects wrong answers, and completes cleanly`, () => {
    let s = M.fresh(st.id);
    for (const t of st.tasks) {
      assert.equal(M.current(s).id, t.id);
      if (t.kind === 'contrast-lab') {
        assert.equal(M.activeVariant(s).id, t.variants[0].id);
        for (const v of t.variants) {
          s = M.apply(s, { type: 'explore', id: v.id });
          assert.equal(M.activeVariant(s).id, v.id);
          assert.equal(M.completedSentence(s), v.sentence);
          assert.equal(s.solved, false);
        }
        // Can always proceed from contrast-lab without grading
        const skipped = M.apply(M.fresh(st.id), { type: 'next' });
        assert.equal(skipped.index, 1);
        s = M.apply(s, { type: 'next' });
        continue;
      }

      // Cannot advance before solving graded steps
      assert.equal(M.apply(s, { type: 'next' }).index, s.index);

      if (t.kind === 'forward-clause' || t.kind === 'reading') {
        const wrong = t.options.find(o => o.id !== t.answer);
        s = M.apply(s, { type: 'answer', id: wrong.id });
        assert.equal(s.solved, false);
        assert.ok(s.last.feedback.length > 0);
        if (t.kind === 'forward-clause') {
          assert.ok(M.completedSentence(s).endsWith('……'));
        }
        s = M.apply(s, { type: 'answer', id: t.answer });
        assert.equal(s.solved, true);
        if (t.kind === 'forward-clause') {
          const right = t.options.find(o => o.id === t.answer);
          assert.equal(M.completedSentence(s), t.prefix + right.textZh);
        }
      } else if (t.kind === 'in-text-scope') {
        assert.equal(M.apply(s, { type: 'check-clause' }).solved, false);
        const wrongSeg = t.segments.find(seg => seg.id && seg.id !== t.answer);
        s = M.apply(s, { type: 'select-clause', id: wrongSeg.id });
        s = M.apply(s, { type: 'check-clause' });
        assert.equal(s.solved, false);
        assert.ok(s.last.feedback.length > 0);
        s = M.apply(s, { type: 'select-clause', id: t.answer });
        s = M.apply(s, { type: 'check-clause' });
        assert.equal(s.solved, true);
      }

      s = M.apply(s, { type: 'next' });
    }
    assert.equal(s.done, true);
    assert.equal(M.fresh(st.id).index, 0);
  });
}

test('all forward-clause and reading options are Traditional Chinese sentences, not Korean meta-labels', () => {
  const hasHangul = text => /[가-힣]/.test(text);
  const hasHan = text => /[\u4e00-\u9fff]/.test(text);
  for (const st of M.studies) {
    for (const t of st.tasks) {
      if (t.options) {
        for (const o of t.options) {
          assert.equal(hasHangul(o.textZh), false, `option ${o.id} should not contain Hangul`);
          assert.equal(hasHan(o.textZh), true, `option ${o.id} should contain Traditional Chinese`);
        }
      }
    }
  }
});

test('apply questions and hints never leak target discourse markers or answer-eliminating spoilers', () => {
  const markers = ['固然', '雖然', '縱然', '依然', '不過', '顯然', '必然', '當然', '不盡然'];
  const spoilers = ['전면 부정', '부분 반박', '극단적 장애', '변화가 두 개', '필연 궤도'];
  for (const st of M.studies) {
    for (const t of st.tasks) {
      if (t.kind !== 'forward-clause' && t.kind !== 'in-text-scope') continue;
      const surface = `${t.question || ''} ${t.promptHint || ''}`;
      for (const m of markers) {
        assert.equal(surface.includes(m), false, `${t.id} leaks marker ${m} in prompt`);
      }
      for (const sp of spoilers) {
        assert.equal(surface.includes(sp), false, `${t.id} leaks spoiler "${sp}" in prompt`);
      }
    }
  }
});
