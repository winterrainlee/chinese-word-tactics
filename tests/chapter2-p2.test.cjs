const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const {contentSourcesFor} = require('../tools/content-contract-audit.cjs');
const ctx = vm.createContext({});
for (const path of [...contentSourcesFor(),'src/flow-signs.js','src/journey-progress.js','src/save-data.js']) {
  vm.runInContext(fs.readFileSync(path,'utf8'),ctx);
}
const P = ctx.JourneyProgress;

test('both field sections open independently after rain, including old saves and optional discoveries',()=>{
  const p1 = ['chapter2-gate-first-look','chapter2-market-first-look','chapter2-workshop-first-look'];
  const p2Entries = ctx.Chapter2Fields.entries.filter(entry => entry.number === '01');
  assert.equal(p2Entries.length, 2);
  for (const seenStories of [[],p1.slice(0,1),p1]) {
    for (const signal of ['pre','normal','forest','04A']) {
      const p = P.normalize({completedMilestones:['chapter1-complete',...(signal==='normal'?['chapter2-rain-passed']:[])],
        seenStories:[...seenStories,...({forest:['first-free-quest-accepted'],'04A':['academic-tower-er-intro']}[signal]||[])]});
      for (const entry of p2Entries) {
        const intro=P.getNode('story:'+entry.prefix+'-intro'),stage=P.getNode('stage:'+entry.id);
        const council = entry.region === 'council-town';
        assert.equal(P.isAvailable(intro,p),signal!=='pre' && !council);
        assert.equal(P.isAvailable(intro,{...p,heardCouncilNotice:true}),signal!=='pre');
        assert.equal(P.isAvailable(intro,{...p,fieldDrafts:{[entry.id]:{prior:false}}}),signal!=='pre');
        assert.equal(P.isJourneyVisible(intro,p),signal!=='pre');
        assert.equal(P.isAvailable(stage,p),false);
        assert.equal(P.isAvailable(stage,{...p,seenStories:[...p.seenStories,intro.id]}),signal!=='pre');
      }
    }
  }
});

test('an unvisited field never displaces an active free quest, and interrupted field play still resumes',()=>{
  const nodes=P.allNodes().filter(n=>!n.chooseOnMap && !n.optionalFirstLook);
  const progress=P.normalize({
    completedStages:nodes.filter(n=>n.type==='stage').map(n=>n.id),
    seenStories:nodes.filter(n=>n.type==='story').map(n=>n.id),
    completedMilestones:['chapter1-complete','chapter2-rain-passed'],lastLocation:{view:'world'}
  });
  assert.equal(P.recommendedNode(progress),null);
  const entry=ctx.Chapter2Fields.entries[0];
  progress.seenStories.push(entry.prefix+'-intro');
  progress.lastLocation={view:'tactical',nodeId:'stage:'+entry.id};
  assert.equal(P.recommendedNode(progress).id,entry.id);
});

test('every field source has one Zhuyin syllable per Han character and all segments/evidence match source text',()=>{
  for (const entry of ctx.Chapter2Fields.entries) {
    for (const [id,[,source]] of Object.entries(entry.sources)) {
      const hanCount = (source.match(/\p{Script=Han}/gu)||[]).length;
      const readingCount = entry.readings[id].trim().split(/\s+/).length;
      assert.equal(readingCount, hanCount, `${entry.id}.${id}: reading=${readingCount} han=${hanCount}`);
    }
    for (const step of entry.steps) {
      if (step.kind === 'perspective-compare') {
        for (const tab of step.tabs) {
          assert.ok(entry.sources[tab.sourceId], `${entry.id}.${step.id}: missing source ${tab.sourceId}`);
          for (const s of tab.signs) assert.ok(ctx.FlowSigns.has(s.sign), `unknown FlowSign ${s.sign}`);
        }
      } else {
        for (const block of step.blocks) {
          assert.ok(entry.sources[block.sourceId], `${entry.id}.${step.id}: missing source ${block.sourceId}`);
          if (Array.isArray(block.segments)) {
            assert.equal(block.segments.map(s=>s.text).join(''), entry.sources[block.sourceId][1]);
          }
        }
        if (step.revealSigns) {
          for (const sign of step.revealSigns) assert.ok(ctx.FlowSigns.has(sign), `unknown FlowSign ${sign}`);
        }
        const evGroups = step.kind === 'in-text-tap'
          ? Object.values(step.evidence || {})
          : step.choices.map(c => c.evidence || []);
        for (const group of evGroups) {
          for (const item of group) {
            const text = entry.sources[item.sourceId]?.[1] || '';
            for (const q of item.quotes) {
              assert.ok(text.includes(q), `${entry.id}.${step.id}: quote "${q}" not found in ${item.sourceId}`);
            }
          }
        }
      }
    }
  }
});

test('both v2 drafts and legacy P2 drafts pass validDraft, upgradeDraft migrates cleanly, and invalid drafts fail',()=>{
  for (const entry of ctx.Chapter2Fields.entries) {
    const fresh = ctx.Chapter2Fields.createDraft(entry, true);
    assert.equal(fresh.version, 2);
    assert.equal(fresh.prior, true);
    assert.equal(fresh.step, undefined);
    assert.equal(fresh.answers.length, entry.steps.length);
    assert.ok(ctx.Chapter2Fields.validDraft(entry, fresh));

    const solvedAnswers = entry.steps.map(s => s.kind === 'perspective-compare' ? 'compared' : s.answer);
    const tabs = entry.steps.flatMap(s => s.kind === 'perspective-compare' ? s.tabs.map(t=>t.id) : []);
    const v2Active = { version: 2, prior: false, step: entry.steps.length - 1, answers: solvedAnswers, ...(tabs.length ? { viewedTabs: tabs } : {}) };
    assert.ok(ctx.Chapter2Fields.validDraft(entry, v2Active));

    const draftsToBackup = [v2Active];
    if (Array.isArray(entry.legacyRows)) {
      const legacy = { prior: true, cursor: 1, links: entry.legacyRows.map(row => row[4]) };
      assert.ok(ctx.Chapter2Fields.validDraft(entry, legacy));
      assert.ok(ctx.Chapter2Fields.validDraft(entry, { prior: false, links: entry.legacyRows.map(() => null) }));

      const upgraded = ctx.Chapter2Fields.upgradeDraft(entry, legacy);
      assert.deepEqual(JSON.parse(JSON.stringify(upgraded)), { version: 2, prior: true, step: 0, answers: Array(entry.steps.length).fill(null) });
      assert.ok(ctx.Chapter2Fields.validDraft(entry, upgraded));
      assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...legacy, links: ['<'] }), false);
      assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...legacy, cursor: 99 }), false);
      draftsToBackup.push(legacy);
    }

    assert.deepEqual(JSON.parse(JSON.stringify(ctx.Chapter2Fields.upgradeDraft(entry, v2Active))), JSON.parse(JSON.stringify(v2Active)));

    // Reject corrupted v2 drafts
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { prior: false }), false);
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...fresh, version: 3 }), false);
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...fresh, step: entry.steps.length }), false);
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...fresh, step: -1 }), false);
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...fresh, answers: ['<'] }), false);
    assert.equal(ctx.Chapter2Fields.validDraft(entry, { ...fresh, viewedTabs: ['unknown-tab'] }), false);

    // SaveData backup accepts both legacy and v2 drafts
    for (const draft of draftsToBackup) {
      const backup = {
        app: ctx.SaveData.APP_ID,
        formatVersion: ctx.SaveData.FORMAT_VERSION,
        createdAt: '2026-12-01T00:00:00.000Z',
        build: null,
        storage: {
          [ctx.SaveData.STORAGE_KEYS.journey]: {
            seenStories: [], completedStages: [], completedMilestones: [],
            acknowledgedNodes: [], stageOutcomes: {},
            fieldDrafts: { [entry.id]: draft },
            lastLocation: { view: 'tactical', nodeId: 'stage:' + entry.id, beat: 0 }
          },
          [ctx.SaveData.STORAGE_KEYS.tactical]: null,
          [ctx.SaveData.STORAGE_KEYS.world]: null,
          [ctx.SaveData.STORAGE_KEYS.pendingCompletion]: null,
          [ctx.SaveData.STORAGE_KEYS.lexicon]: null
        }
      };
      assert.equal(ctx.SaveData.validateBackup(backup).ok, true);
    }
  }
});

test('step prompts contain no answer spoilers or meta instructions and Korean copy uses 물길마을',()=>{
  const metaRe = /(정답은|버튼을 누르면|자동 저장|시스템|클릭하면|튜토리얼)/;
  for (const entry of ctx.Chapter2Fields.entries) {
    assert.equal(JSON.stringify(entry.sources).includes('삼계진'), false, `${entry.id} sources should use 물길마을`);
    assert.equal(JSON.stringify(entry.steps).includes('삼계진'), false, `${entry.id} steps should use 물길마을`);
    for (const step of entry.steps) {
      assert.equal(metaRe.test(step.prompt), false, `${entry.id}.${step.id} prompt has meta wording: ${step.prompt}`);
      if (step.kind === 'in-text-tap') {
        const answerSeg = step.blocks.flatMap(b => b.segments || []).find(s => s.id === step.answer);
        assert.ok(answerSeg, `${entry.id}.${step.id} missing answer segment`);
        assert.equal(step.prompt.includes(answerSeg.text), false, `${entry.id}.${step.id} prompt leaks answer text`);
      }
      if (step.kind === 'case-judge') {
        const answerChoice = step.choices.find(c => c.id === step.answer);
        assert.ok(answerChoice, `${entry.id}.${step.id} missing answer choice`);
        assert.equal(step.prompt.includes(answerChoice.label), false, `${entry.id}.${step.id} prompt leaks answer label`);
      }
    }
  }
});
