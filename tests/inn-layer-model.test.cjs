const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const scene=require('../assets/inn-lobby-c/scene.json');
require('../src/academic-tower-er-04a-runtime.js');
require('../src/journey-content.js');
require('../src/journey-progress.js');
require('../src/inn-lobby-runtime.js');
const {visible,stateFor,dialogueFor,keeperPendingEvents,hasKeeperNotice,OBJECT_WORDS,DIALOGUES}=globalThis.InnLobby;
const hanCount=text=>[...text].filter(ch=>/\p{Script=Han}/u.test(ch)).length;

test('inn lobby scene: eight independent combinations and stable identities',()=>{
 const ids=scene.objects.map(o=>o.id);assert.equal(new Set(ids).size,ids.length);
 for(const o of scene.objects){assert.ok(scene.conditions[o.condition]);assert.ok(scene.layers[o.layer]);if(o.asset){assert.ok(scene.assets[o.asset]);assert.ok(scene.placements[o.placement]);}if(o.interaction)assert.ok(scene.interactions[o.interaction]);}
 for(const a of Object.values(scene.assets))assert.ok(fs.existsSync('assets/inn-lobby-c/'+a.src));
 for(let n=0;n<8;n++){
  const state={board:!!(n&1),rain:!!(n&2),newQuest:!!(n&4)};
  const shown=scene.objects.filter(o=>visible(scene.conditions[o.condition],state)).map(o=>o.id);
  assert.equal(shown.includes('inn.lobby.board'),state.board);
  assert.equal(shown.includes('inn.lobby.notice.first'),state.board);
  assert.equal(shown.includes('inn.lobby.notice.new'),state.board&&state.newQuest);
  assert.equal(shown.includes('inn.lobby.rain.water'),state.rain);
  assert.equal(shown.includes('inn.lobby.rain.belongings'),state.rain);
  assert.ok(shown.includes('inn.lobby.structure'));
  assert.ok(shown.includes('inn.lobby.keeper'));
 }
 assert.deepEqual(scene.objects.map(o=>o.id),ids);
});

test('chapter2-complete clears lobby rain traces while preserving post-rain state during chapter 2',()=>{
 const ch1={completedMilestones:['inn-unlocked'],seenStories:[]};
 const postRain={completedMilestones:['chapter1-complete','chapter2-rain-passed'],seenStories:['chapter2-rain-opening']};
 const ch2Active={completedMilestones:['chapter1-complete','chapter2-rain-passed'],seenStories:['chapter2-rain-opening','chapter2-council-first-intro']};
 const ch2Complete={completedMilestones:['chapter1-complete','chapter2-rain-passed','chapter2-complete'],seenStories:['chapter2-rain-opening','chapter2-border-departure-result']};
 const ch2StoryOnly={completedMilestones:['chapter1-complete','chapter2-rain-passed'],seenStories:['chapter2-rain-opening','chapter2-border-departure-result']};

 assert.equal(stateFor(ch1).rain,false);
 assert.equal(stateFor(postRain).rain,true);
 assert.equal(stateFor(ch2Active).rain,true);
 assert.equal(stateFor(ch2Complete).rain,false);
 assert.equal(stateFor(ch2StoryOnly).rain,false);
});

test('all six lobby objects and four phase dialogues include exact Han-matched Zhuyin',()=>{
 assert.deepEqual(Object.keys(OBJECT_WORDS).sort(),['cup','ledger','pot','table','water','wet']);
 for(const [key,entry] of Object.entries(OBJECT_WORDS)){
  assert.ok(entry.zh&&entry.ko&&entry.note&&entry.pronunciation,key);
  const syllables=entry.pronunciation.trim().split(/\s+/);
  assert.equal(syllables.length,hanCount(entry.zh),`lobby object ${key} syllable count`);
 }
 assert.deepEqual(Object.keys(DIALOGUES).sort(),['chapter1','chapter2-active','chapter2-complete','post-rain']);
 for(const [phase,entry] of Object.entries(DIALOGUES)){
  assert.ok(entry.zh&&entry.ko&&entry.pronunciation,phase);
  const syllables=entry.pronunciation.trim().split(/\s+/);
  assert.equal(syllables.length,hanCount(entry.zh),`dialogue ${phase} syllable count`);
 }

 const d1=dialogueFor({completedMilestones:['inn-unlocked'],seenStories:[]});
 const d2=dialogueFor({completedMilestones:['chapter1-complete','chapter2-rain-passed'],seenStories:['chapter2-rain-opening']});
 const d3=dialogueFor({completedMilestones:['chapter1-complete','chapter2-rain-passed'],seenStories:['chapter2-rain-opening','chapter2-council-first-intro']});
 const d4=dialogueFor({completedMilestones:['chapter1-complete','chapter2-rain-passed','chapter2-complete'],seenStories:['chapter2-rain-opening','chapter2-border-departure-result']});
 assert.equal(d1.phase,'chapter1');
 assert.equal(d2.phase,'post-rain');
 assert.match(d2.zh,/雖然.*不過/);
 assert.equal(d3.phase,'chapter2-active');
 assert.match(d3.zh,/目前/);
 assert.equal(d4.phase,'chapter2-complete');
 assert.match(d4.zh,/雖然.*不過/);
 assert.match(d4.zh,/大城/);
});

test('keeper pending events detect chapter 1 finale, council report, departure prep, and free quests',()=>{
 const prev={
  Chapter1Finale:globalThis.Chapter1Finale,
  Chapter2Rain:globalThis.Chapter2Rain,
  FirstFreeQuest:globalThis.FirstFreeQuest
 };
 try{
  globalThis.Chapter1Finale={isReady:v=>Boolean(v._ch1Ready)};
  globalThis.Chapter2Rain={needsIntro:v=>Boolean(v._needsRain)};
  globalThis.FirstFreeQuest={needsOffer:v=>Boolean(v._needsOffer),needsReport:v=>Boolean(v._needsReport)};

  assert.deepEqual(keeperPendingEvents({seenStories:[]}),[]);
  assert.equal(hasKeeperNotice({seenStories:[]}),false);
  assert.deepEqual(keeperPendingEvents({_ch1Ready:true,seenStories:[]}),['chapter1-finale']);
  assert.equal(hasKeeperNotice({_ch1Ready:true,seenStories:[]}),true);
  assert.deepEqual(keeperPendingEvents({_needsRain:true,_needsOffer:true,seenStories:[]}),[]);
  assert.deepEqual(keeperPendingEvents({seenStories:['chapter2-council-first-result']}),['council-report']);
  assert.deepEqual(keeperPendingEvents({seenStories:['chapter2-council-first-result','chapter2-council-inn-report']}),[]);
  assert.deepEqual(keeperPendingEvents({seenStories:['chapter2-council-joint-result']}),['departure-prep']);
  assert.deepEqual(keeperPendingEvents({seenStories:['chapter2-council-joint-result','chapter2-inn-departure-prep']}),[]);
  assert.deepEqual(keeperPendingEvents({_needsOffer:true,seenStories:[]}),['free-quest-offer']);
  assert.deepEqual(keeperPendingEvents({_needsReport:true,seenStories:[]}),['free-quest-report']);
 } finally {
  globalThis.Chapter1Finale=prev.Chapter1Finale;
  globalThis.Chapter2Rain=prev.Chapter2Rain;
  globalThis.FirstFreeQuest=prev.FirstFreeQuest;
 }
});

test('mobile art budget and preserved authored sources',()=>{
 const crypto=require('node:crypto');
 const originals=require('../assets/inn-lobby-c/assets/manifest.json');
 for(const file of originals){
  const data=fs.readFileSync('assets/inn-lobby-c/assets/'+file.file);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'),file.sha256);
 }
 const derivatives=require('../assets/inn-lobby-c/assets/mobile/manifest.json');
 for(const file of derivatives.assets){
  const data=fs.readFileSync('assets/inn-lobby-c/'+file.src);
  assert.equal(data.length,file.bytes);
  assert.equal(crypto.createHash('sha256').update(data).digest('hex'),file.sha256);
 }
 const urls=[...new Set(Object.values(scene.assets).map(a=>a.src))];
 assert.ok(urls.every(url=>url.startsWith('assets/mobile/')));
 const bytes=urls.reduce((n,url)=>n+fs.statSync('assets/inn-lobby-c/'+url).size,0);
 assert.ok(bytes<160000,`mobile image budget exceeded: ${bytes}`);
});
