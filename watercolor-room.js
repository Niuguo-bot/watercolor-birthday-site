/* User supplied watercolor layers. Rigid paper motion, no image warping.
   Final painting remains exact; incomplete furniture slices never move alone. */
(()=>{
 const assets='watercolor-room/assets/';
 const previousSetup=setupStoryInteraction;
 setupStoryInteraction=function(){
  storyDialog.classList.toggle('watercolor-room-dialog',currentStory===2);
  if(currentStory!==2){previousSetup();return;}
  memoryCleanup();memoryCleanup=()=>{};clearInterval(interactionTick);interactionTick=null;
  const scene=videoElement('story-scene');scene.className='story-scene';
  if(!videoElement('story-actions')){const panel=document.createElement('div');panel.id='story-actions';panel.className='story-actions';scene.after(panel);}
  scene.innerHTML=`<div class="wc-room-stage" aria-label="一起布置新家，坐在电脑前看剧"><div class="wc-room-camera">
   <img class="wc-room-empty" src="${assets}room-empty.png" alt="仅摆着冰箱的新家空房间">
   <div class="wc-room-desk"><img src="${assets}room-no-monitor.png" alt="摆好电脑桌，桌面尚未放显示器"><div class="wc-room-monitor"><img src="${assets}room-clean.png" alt="放好显示器"><div class="wc-room-screen-cover"></div><div class="wc-room-screen-light"></div></div></div>
   <div class="wc-room-chairs"><img class="wc-empty-chair wc-chair-boy" src="${assets}chair_black-tight.png" alt="黑色电脑椅"><img class="wc-empty-chair wc-chair-girl" src="${assets}chair_beige-tight.png" alt="母版中的米色电脑椅"></div>
   <div class="wc-room-standing"><img class="wc-standing-boy" src="${assets}person_boy-tight.png" alt="男生站姿"><img class="wc-standing-girl" src="${assets}person_girl-tight.png" alt="女生站姿，衣着保留母版"></div>
   <div class="wc-room-seated"><img class="wc-seated-boy" src="${assets}full/group_boy.png" alt="男生坐在黑色椅子上"><img class="wc-seated-girl" src="${assets}full/group_girl.png" alt="女生坐在米色椅子上"></div>
   <img class="wc-room-final" src="${assets}original.png" alt="两个人坐在电脑前看《大明王朝1566》">
   <div class="wc-room-playing-glow"></div>
  </div><div class="wc-room-target" data-room-target="desk" aria-label="电脑桌摆放位置"></div><div class="wc-room-target" data-room-target="monitor" aria-label="显示器摆放位置"></div><div class="wc-room-target" data-room-target="chair" aria-label="两把电脑椅摆放位置"></div></div>`;
  videoMemoryPanel('拖动或点击','<button data-furniture="desk">摆好电脑桌</button><button data-furniture="monitor">放好显示器</button><button data-furniture="chair">摆好两把椅子</button>');
  const stage=scene.querySelector('.wc-room-stage'),desk=stage.querySelector('.wc-room-desk'),cleanups=[],placed=new Set();
  const copy=videoElement('story-copy');scene.after(copy);copy.textContent='一起看《大明王朝1566》。';
  videoElement('memory-caption').textContent='';videoElement('story-line').textContent='';
  let elapsed=0,last=0,frame=0,disposed=false,sitAt=-1,finished=false,artReady=false;
  const standing=stage.querySelector('.wc-room-standing'),chairs=stage.querySelector('.wc-room-chairs'),seated=stage.querySelector('.wc-room-seated'),final=stage.querySelector('.wc-room-final');
  const smooth=(age,start,duration)=>{const p=Math.max(0,Math.min(1,(age-start)/duration));return p*p*(3-2*p)};
  const paused=()=>storyPaused||document.body.classList.contains('motion-paused')||document.hidden;
  const buttons=[...document.querySelectorAll('[data-furniture]')];
  const updateButtons=()=>buttons.forEach(button=>button.disabled=!artReady||placed.has(button.dataset.furniture)||(button.dataset.furniture==='monitor'&&!placed.has('desk'))||(button.dataset.furniture==='chair'&&!placed.has('monitor')));
  function place(item){
   if(!artReady||paused()||placed.has(item))return;
   placed.add(item);stage.classList.add('has-'+item);
   stage.querySelector(`[data-room-target="${item}"]`).hidden=true;sceneInteracted=true;
   if(item==='desk')desk.classList.add('placed','home-desk');
   if(item==='monitor'){
    desk.classList.add('home-monitor');stage.dispatchEvent(new CustomEvent('story-furniture-placed',{bubbles:true}));
   }
   if(item==='chair')sitAt=elapsed;
   updateButtons();
  }
  buttons.forEach(button=>cleanups.push(installDragSource(button,stage.querySelector(`[data-room-target="${button.dataset.furniture}"]`),()=>place(button.dataset.furniture))));
  updateButtons();
  // Decode hidden seated layers before the interaction, rather than during
  // their first visible frame. A replay uses the browser's decoded image cache.
  Promise.all([...stage.querySelectorAll('img')].map(image=>image.decode())).then(()=>{
   if(disposed)return;artReady=true;updateButtons();
  }).catch(()=>{if(!disposed)videoElement('memory-caption').textContent='画面素材未加载完整，请重新打开这一幕。'});
  function tick(now){
   if(disposed)return;if(last&&!paused())elapsed+=Math.min(100,now-last);last=now;
   if(sitAt>=0&&!finished){const age=elapsed-sitAt;
    // One paused scene clock drives every layer; no visibility jump or
    // independently running CSS transition can skip the standing-to-seat blend.
    const sit=smooth(age,480,240),lower=smooth(age,280,440),settle=smooth(age,980,260);
    standing.style.opacity=String(1-sit);standing.style.transform=`translate3d(0,${lower*7}px,0)`;
    chairs.style.opacity=String(1-sit);
    seated.style.opacity=String(sit);seated.style.transform=`translate3d(0,${-5*(1-smooth(age,480,440))}px,0)`;
    final.style.opacity=String(settle);
    // Keep the seated layer underneath the final painting at full opacity.
    // Fading both at once previously exposed the empty room between them.
    if(age>=1400){stage.classList.add('room-settled');finished=true;finishVideoMemory('');}
   }
   frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
  const observer=new MutationObserver(()=>{if(storyDialog.open)syncEnvironment()});observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  memoryCleanup=()=>{disposed=true;cancelAnimationFrame(frame);cleanups.forEach(fn=>fn());observer.disconnect();};
  window.__watercolorRoom={get state(){return {placed:[...placed],elapsed,sitAge:sitAt<0?-1:elapsed-sitAt,artReady,finished,paused:paused()}}};
 };
 const previousShow=showStory;
 showStory=function(index){storyDialog.classList.toggle('watercolor-room-dialog',index===2);previousShow(index)};
 const film=document.querySelectorAll('.film-front')[2];
 if(film){film.classList.add('watercolor-film');film.innerHTML=`<img src="${assets}original.png" alt="一起布置新家的水彩画"><label>一起搬家</label>`;}
 const node=document.querySelector('.story-node[data-story="2"] .node-art');
 if(node)node.innerHTML=`<img class="watercolor-room-thumb" src="${assets}original.png" alt="一起布置新家">`;
 const badge=document.querySelector('.watercolor-version');if(badge)badge.textContent='水彩版 · 第一至三幕';
 if(new URLSearchParams(location.search).has('preview-third'))setTimeout(()=>{goVideoStage('map');showStory(2)},220);
})();
