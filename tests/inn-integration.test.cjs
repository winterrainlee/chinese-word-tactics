const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
require('../src/academic-tower-er-04a-runtime.js');require('../src/journey-content.js');require('../src/journey-progress.js');require('../src/save-data.js');
const P=globalThis.JourneyProgress;
function disk(){const data=new Map();return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}}
test('visit persists through reload, backup and restore without changing story progress',()=>{
 const d=disk(),s=P.createStore(d),before=s.get();assert.equal(before.innVisited,false);
 s.visitInn();assert.equal(P.createStore(d).get().innVisited,true);
 const b=SaveData.createBackup(d);assert.equal(SaveData.validateBackup(b).ok,true);
 const d2=disk();SaveData.restoreBackup(d2,b);const after=P.createStore(d2).get();assert.equal(after.innVisited,true);
 delete before.innVisited;delete after.innVisited;assert.deepEqual(after,before);
});
test('legacy room evidence migrates but unlock alone does not invent a visit',()=>{
 assert.equal(P.normalize({completedMilestones:['inn-unlocked']}).innVisited,false);
 assert.equal(P.normalize({seenStories:['chapter1-room-finale']}).innVisited,true);
 assert.equal(P.normalize({seenStories:['first-free-quest-accepted']}).innVisited,true);
 assert.equal(P.normalize({seenStories:['academic-tower-turn-result']}).innVisited,false);
});
test('room furniture carries everyday notes and desk connects to ReaderRuntime with room return context',()=>{
 const hanCount=text=>[...text].filter(ch=>/\p{Script=Han}/u.test(ch)).length;
 let lastInfo=null, readerOpts=null;
 const sandbox={
  window:{scrollY:42},
  InnSceneUtils:{info:(sceneId,payload)=>{lastInfo={sceneId,payload};}},
  ReaderRuntime:{open:opts=>{readerOpts=opts;return true;}},
  console
 };
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','src/inn-room-scene.js'),'utf8'),sandbox);
 const {objects,showObject}=sandbox.InnRoomScene;
 assert.deepEqual(Array.from(objects,o=>o.word),['床','桌子','椅子','箱子']);
 for(const o of objects){
  assert.ok(o.pronunciation&&o.ko&&o.note,o.id);
  assert.equal(o.pronunciation.trim().split(/\s+/).length,hanCount(o.word),o.id);
  showObject(o);
  assert.equal(lastInfo.sceneId,'innRoomScene');
  assert.equal(lastInfo.payload.zh,o.word);
  assert.equal(lastInfo.payload.note,o.note);
  if(o.id==='desk'){
   assert.equal(lastInfo.payload.actions.length,1);
   assert.equal(lastInfo.payload.actions[0].label,'책상에서 글 읽기');
   lastInfo.payload.actions[0].onClick();
   assert.equal(readerOpts.returnContext.viewId,'innRoomView');
   assert.equal(readerOpts.returnContext.focus.value,'hotspot-desk');
  }else{
   assert.equal(lastInfo.payload.actions.length,0);
  }
 }
});
