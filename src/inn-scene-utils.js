/* Shared only by the two actual inn scenes: placement, images, touch targets. */
(() => {
  function rect(el,p) {
    Object.assign(el.style,{left:p.x+'%',top:p.y+'%',width:p.w+'%',height:p.h+'%'});
    if(p.rotate) el.style.transform=`rotate(${p.rotate}deg)`;
  }
  function image(id,src,p,z,onError,clipPath) {
    const el=document.createElement('img');el.className='innSceneLayer';el.alt='';el.draggable=false;
    el.dataset.objectId=id;el.style.zIndex=z;rect(el,p);
    if(clipPath)el.style.clipPath=clipPath;
    if(onError)el.onerror=onError;
    el.src=src;return el;
  }
  function target(id,label,p,priority,activate) {
    const el=document.createElement('button');el.type='button';el.className='innSceneTarget';
    el.dataset.interaction=id;el.setAttribute('aria-label',label);el.style.zIndex=100+priority;rect(el,p);
    const text=document.createElement('span');text.textContent=label.replace(/살펴보기|과 이야기하기/g,'');el.append(text);
    el.onclick=activate;return el;
  }
  const timers=new WeakMap(), seen=new Set(), lastDialogue=new WeakMap();
  const isHan=ch=>/\p{Script=Han}/u.test(ch);
  const isTrailingPunct=ch=>/[，。！？；：、」』）】]/.test(ch);
  function renderDialogueChinese(el,text,pronunciation) {
    const enabled=globalThis.SettingsRuntime?.showPronunciation?.()===true;
    const syllables=enabled&&typeof pronunciation==='string'&&pronunciation.trim()
      ? pronunciation.trim().split(/\s+/) : null;
    const chars=[...text];
    const hanCount=chars.filter(isHan).length;
    const valid=syllables&&syllables.length===hanCount ? syllables : null;
    el.dataset.pronunciation=valid?'true':'false';
    el.setAttribute('aria-label',text);
    if(!valid){el.textContent=text;return;}
    const fragment=document.createDocumentFragment();
    let idx=0;
    for(let i=0;i<chars.length;i++){
      const ch=chars[i];
      if(!isHan(ch)){fragment.append(document.createTextNode(ch));continue;}
      const ruby=document.createElement('ruby');
      const base=document.createElement('rb');
      const reading=document.createElement('rt');
      const readingText=document.createElement('span');
      base.textContent=ch;
      readingText.className='storyPronunciation';
      readingText.textContent=valid[idx++]||'';
      reading.setAttribute('aria-hidden','true');
      reading.append(readingText);
      ruby.append(base,reading);
      if(i+1<chars.length&&isTrailingPunct(chars[i+1])){
        const keep=document.createElement('span');
        keep.className='innRubyKeep';
        keep.append(ruby,document.createTextNode(chars[++i]));
        fragment.append(keep);
      }else{
        fragment.append(ruby);
      }
    }
    el.replaceChildren(fragment);
  }
  function panel(scene,host) {
    if(host.dataset.innPanel)return;
    host.dataset.innPanel='true';host.className='innSceneFooter';
    host.replaceChildren();
    const content=document.createElement('div');content.className='innInfo';
    content.setAttribute('role','status');content.setAttribute('aria-live','polite');content.setAttribute('aria-atomic','true');
    content.tabIndex=0;content.setAttribute('aria-label','조사 내용');
    const help=document.createElement('button');help.type='button';help.className='innHelp';help.textContent='?';
    help.setAttribute('aria-label','조사할 수 있는 위치 잠깐 보기');help.onclick=()=>hints(scene);
    host.append(content,help);reset(scene);
    const view=scene.closest?.('.appView');
    if(view&&typeof MutationObserver==='function'){
      new MutationObserver(()=>{
        if(view.hidden)return;
        const saved=lastDialogue.get(scene);
        const el=content.querySelector('.innDialogue');
        if(saved&&el)renderDialogueChinese(el,saved.zh,saved.pronunciation);
      }).observe(view,{attributes:true,attributeFilter:['hidden']});
    }
  }
  function info(sceneId,{zh='',pronunciation='',ko='',note='',dialogue=false,actions=[]}={}) {
    const scene=document.getElementById(sceneId),content=scene?.parentElement.querySelector('.innInfo');
    if(!content)return;
    content.replaceChildren();
    function line(text,cls,lang){if(!text)return;const el=document.createElement('div');el.className=cls;el.textContent=text;if(lang)el.lang=lang;content.append(el);return el;}
    if(dialogue){
      const el=line(zh,'innDialogue','zh-Hant');
      if(el)renderDialogueChinese(el,zh,pronunciation);
      lastDialogue.set(scene,{zh,pronunciation});
      const button=document.createElement('button');button.type='button';button.className='innTranslation';button.textContent='한국어 뜻 보기';button.setAttribute('aria-expanded','false');
      const meaning=line(ko,'innMeaning','ko');meaning.hidden=true;
      button.onclick=()=>{meaning.hidden=!meaning.hidden;button.setAttribute('aria-expanded',String(!meaning.hidden));button.textContent=meaning.hidden?'한국어 뜻 보기':'한국어 뜻 숨기기';};
      content.append(button);
    }else{
      lastDialogue.delete(scene);
      line(zh,'innWord','zh-Hant');line(pronunciation,'innPronunciation','zh-Bopo');
      line(ko,'innMeaning','ko');
    }
    line(note,'innNote','ko');
    if(Array.isArray(actions)&&actions.length){
      const row=document.createElement('div');row.className='innInfoActions';
      for(const action of actions){
        if(!action||!action.label||typeof action.onClick!=='function')continue;
        const btn=document.createElement('button');btn.type='button';btn.className=action.className||'innActionBtn';
        if(action.id)btn.id=action.id;
        btn.textContent=action.label;btn.onclick=action.onClick;
        row.append(btn);
      }
      if(row.childNodes.length)content.append(row);
    }
    content.scrollTop=0;
    content.scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function reset(scene){lastDialogue.delete(scene);const content=scene.parentElement.querySelector('.innInfo');if(content){content.textContent='물건이나 사람을 눌러봐.';content.scrollTop=0;}}
  function point(target,x=50,y=50){const dot=document.createElement('i');dot.className='innHintPoint';dot.setAttribute('aria-hidden','true');dot.style.left=x+'%';dot.style.top=y+'%';target.append(dot);}
  function hints(scene,representatives) {
    clearTimeout(timers.get(scene));
    scene.querySelectorAll('.innHalo').forEach(el=>el.classList.remove('innHalo'));
    const ids=representatives||[...scene.querySelectorAll('[data-interaction]')].map(el=>el.dataset.interaction);
    for(const id of ids){
      scene.querySelectorAll('[data-hint-for]').forEach(el=>{if(el.dataset.hintFor===id)el.classList.add('innHalo');});
      scene.querySelectorAll('[data-interaction]').forEach(el=>{if(el.dataset.interaction===id)el.querySelector('.innHintPoint')?.classList.add('innHalo');});
    }
    if(!representatives)scene.querySelectorAll('.innDeskKeepsakeMark').forEach(el=>el.classList.add('innHalo'));
    timers.set(scene,setTimeout(()=>scene.querySelectorAll('.innHalo').forEach(el=>el.classList.remove('innHalo')),1500));
  }
  async function visit(scene,representatives){
    reset(scene);
    const key='inn-exploration-help-v1:'+scene.id;
    try{if(GameStorage.getItem(key))return;}catch{}
    if(seen.has(key))return;
    await Promise.all([...scene.querySelectorAll('img')].map(img=>img.decode?.().catch(()=>{})));
    if(scene.closest('[hidden]'))return;
    seen.add(key);try{GameStorage.setItem(key,'1');}catch{}
    hints(scene,representatives);
  }
  globalThis.InnSceneUtils=Object.freeze({rect,image,target,panel,info,point,hints,visit});
})();
