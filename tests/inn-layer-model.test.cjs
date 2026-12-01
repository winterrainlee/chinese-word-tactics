const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const scene=require('../assets/inn-lobby-c/scene.json');
require('../src/inn-lobby-runtime.js');
const {visible}=globalThis.InnLobby;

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
