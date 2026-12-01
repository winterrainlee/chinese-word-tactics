/* C room assets and placements. Words and keepsake eligibility remain owned by their runtimes. */
(() => {
  const ROOT='./assets/inn-room-c/mobile/';
  const objects=Object.freeze([
    Object.freeze({id:'bed',word:'床',pronunciation:'ㄔㄨㄤˊ',ko:'침대',note:'하루를 마치고 누워 쉴 수 있는 작은 침대야.',box:{x:4,y:16,w:46,h:43},hit:{x:8,y:29,w:37,h:20},z:10}),
    Object.freeze({id:'desk',word:'桌子',pronunciation:'ㄓㄨㄛ ㄗ˙',ko:'책상',note:'메모를 정리하거나 글을 펼쳐 읽기 좋은 책상이야.',box:{x:57,y:18,w:35,h:29},hit:{x:59,y:29,w:14,h:11},z:10}),
    Object.freeze({id:'chair',word:'椅子',pronunciation:'ㄧˇ ㄗ˙',ko:'의자',note:'책상 앞에 놓인 소박한 나무 의자야.',box:{x:66,y:36,w:21,h:27},hit:{x:67,y:44,w:18,h:17},z:20}),
    Object.freeze({id:'chest',word:'箱子',pronunciation:'ㄒㄧㄤ ㄗ˙',ko:'상자',note:'여행 짐과 받아 둔 물건을 넣어 두는 나무 상자야.',box:{x:5,y:55,w:35,h:25},hit:{x:9,y:71,w:28,h:9},z:30})
  ]);
  const preloaded=new Map();
  function preload() {
    if(!preloaded.has('background')){
      const image=new Image();image.src=ROOT+'background.webp';preloaded.set('background',image);
    }
    return Promise.resolve(ROOT+'background.webp');
  }
  function showObject(o) {
    const actions=o.id==='desk'&&globalThis.ReaderRuntime?.open
      ? [{
          id:'innDeskReader',
          label:'책상에서 글 읽기',
          onClick:()=>globalThis.ReaderRuntime.open({
            returnContext:{viewId:'innRoomView',scrollY:window.scrollY,focus:{kind:'id',value:'hotspot-desk'}}
          })
        }]
      : [];
    InnSceneUtils.info('innRoomScene',{
      zh:o.word,
      pronunciation:o.pronunciation,
      ko:o.ko,
      note:o.note,
      actions
    });
  }
  function mount() {
    const scene=document.getElementById('innRoomScene');if(!scene||scene.dataset.cRoom)return;
    scene.dataset.cRoom='true';scene.classList.add('innLayerScene');
    const old=document.getElementById('innRoomBackdrop');old.src=ROOT+'background.webp';old.dataset.objectId='inn.room.structure';
    const status=document.getElementById('innRoomLoading');status.className='innRoomAssetStatus';
    let failed=false;
    function failure(){failed=true;status.hidden=false;status.replaceChildren(document.createTextNode('그림을 불러오지 못했어. '));
      const b=document.createElement('button');b.textContent='다시 불러오기';b.onclick=retry;status.append(b);}
    function retry(){failed=false;status.hidden=false;status.textContent='방 안을 살펴보는 중…';
      for(const img of scene.querySelectorAll('img[data-object-id]'))img.src=img.src.split('?')[0]+'?retry='+Date.now();}
    function loaded(){if(failed)return;const all=[...scene.querySelectorAll('img[data-object-id]')];
      if(all.every(i=>i.complete&&i.naturalWidth>0)){status.hidden=true;old.dataset.loaded='true';}}
    old.onerror=failure;old.onload=loaded;
    const layers=document.createElement('div');layers.id='innRoomLayers';scene.insertBefore(layers,document.getElementById('innRoomHotspots'));
    const host=document.getElementById('innRoomHotspots');host.replaceChildren();host.dataset.loaded='true';
    for(const o of objects){
      const img=InnSceneUtils.image('inn.room.'+o.id,ROOT+o.id+'.webp',o.box,o.z,failure);img.onload=loaded;img.dataset.hintFor=o.id;layers.append(img);
      const b=InnSceneUtils.target(o.id,o.ko+' 살펴보기',o.hit,10,()=>showObject(o));
      b.id='hotspot-'+o.id;b.dataset.word=o.word;b.dataset.ko=o.ko;host.append(b);
    }
    const door=InnSceneUtils.target('room-door','문을 열고 로비로 내려가기',{x:86,y:59,w:14,h:33},5,()=>WorldInn.openLobby());
    door.id='hotspot-door';door.dataset.action='leave-room';host.append(door);
    InnSceneUtils.point(door,45,30);
    InnSceneUtils.panel(scene,document.getElementById('innRoomHint'));
    loaded();
  }
  globalThis.InnRoomScene=Object.freeze({objects,showObject,mount,preload});
})();
