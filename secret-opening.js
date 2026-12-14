/* User supplied full-canvas poses keep the chair, body and furniture aligned. */
(()=>{
 const assets='assets/secret-opening/',initialHash=location.hash;
 const stage=document.createElement('section');stage.id='secret-opening';stage.className='secret-stage';stage.setAttribute('aria-labelledby','secret-title');
 stage.innerHTML=`<div class="secret-heading"><img class="secret-question-boy" src="assets/secret-opening/question-boy.png" alt="大咪的水彩纸偶"><h2 id="secret-title">为什么小咪最近<span>鬼鬼祟祟？</span></h2></div>
 <div class="secret-scene" data-phase="working" aria-label="小咪坐在电脑前，偷偷准备网页">
 <img class="secret-layer" src="${assets}room.webp" alt="白色电脑桌、置物架、饮水机和冰箱组成的水彩房间">
 <div class="secret-screen"><img class="secret-editor" src="${assets}editor.webp" alt="素材编辑界面"><img class="secret-desktop" src="${assets}desktop.webp" alt="普通水彩桌面"><i class="secret-screen-cursor" aria-hidden="true"></i><button class="secret-gift" id="secret-gift" aria-label="打开屏幕上的水彩礼物卡片" tabindex="-1"><img src="${assets}card.webp" alt="水彩花朵礼物卡片"></button></div>
 <img class="secret-layer secret-seated-base" src="${assets}seated-body.png" alt="小咪坐在电脑椅上"><img class="secret-layer secret-pose is-visible" id="secret-focused" src="${assets}focused-head.png" alt="小咪专注地坐在电脑椅上">
 <img class="secret-layer secret-pose" id="secret-turned" src="${assets}turned-head.png" alt="小咪回头看你，露出一点得意的表情">
 <div class="secret-speech" id="secret-speech" role="status" aria-live="polite"></div></div>
 <div class="secret-controls"><button class="button" id="secret-ask" disabled>小咪，你在忙什么</button><img class="secret-button-sticker" src="assets/girl-rabbit-cursor/sticker.png" alt="" aria-hidden="true"><p class="secret-screen-hint" hidden><span aria-hidden="true">↑</span>点一下屏幕里的卡片</p></div>`;
 document.querySelector('#main').prepend(stage);
 const scene=stage.querySelector('.secret-scene'),ask=stage.querySelector('#secret-ask'),gift=stage.querySelector('#secret-gift'),speech=stage.querySelector('#secret-speech'),focused=stage.querySelector('#secret-focused'),turned=stage.querySelector('#secret-turned');
 let phase='working',phaseAt=0,elapsed=0,last=0,ready=false,musicTouched=false;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const previousGo=goVideoStage;
 goVideoStage=function(next){
  if(next==='secret'){
   resetOpening();
   previousGo('intro');videoStage='secret';document.body.dataset.stage='secret';history.replaceState(null,'','#secret');
   document.querySelectorAll('[data-stage-link]').forEach(button=>button.classList.toggle('active',button.dataset.stageLink==='secret'));
  }else previousGo(next);
  document.documentElement.classList.remove('secret-start');
 };
 const nav=document.querySelector('.video-nav'),replay=document.createElement('button');replay.dataset.stageLink='secret';replay.textContent='小咪的小秘密';nav.prepend(replay);
 document.querySelector('[data-stage-link=intro]').textContent='生日首页';
 // The shared navigation listener calls the wrapped stage switch above.
 document.querySelector('#music').addEventListener('click',()=>musicTouched=true);
 const music=()=>{}; // The opening uses computer ambience; music begins on the next page.
 function setPhase(next){phase=next;phaseAt=elapsed;scene.dataset.phase=next;}
 let poseTurned=false,poseAnimations=[],poseFrozen=false;
 function pose(turn,instant=false){
  if(turn===poseTurned&&!instant)return;
  const from=[focused,turned].map(el=>Number(getComputedStyle(el).opacity));
  poseAnimations.forEach(animation=>animation.cancel());poseAnimations=[];poseTurned=turn;
  focused.classList.toggle('is-visible',!turn);turned.classList.toggle('is-visible',turn);
  if(instant||reduce.matches)return;
  // Crossfade predecoded, aligned artwork; the chair and room never move or warp.
  poseAnimations=[focused,turned].map((el,i)=>el.animate([{opacity:from[i]},{opacity:i===0?Number(!turn):Number(turn)}],{duration:220,easing:'cubic-bezier(.4,0,.2,1)'}));
  if(document.hidden||document.body.classList.contains('motion-paused'))poseAnimations.forEach(animation=>animation.pause());
 }
 function say(text){speech.dataset.length=text.length>6?"long":"short";speech.innerHTML="";const words=document.createElement("span");words.textContent=text;speech.append(words);speech.classList.add('is-visible');}
 function enterBirthday(){goVideoStage('intro');document.querySelector('.hero-copy>.button')?.focus({preventScroll:true});}
 function resetOpening(){setPhase('working');pose(false,true);speech.classList.remove('is-visible');ask.hidden=false;ask.disabled=!ready;ask.innerHTML='小咪，你在忙什么';gift.tabIndex=-1;stage.querySelector('.secret-screen-hint').hidden=true;}
 ask.addEventListener('click',()=>{
  music();
  if(phase==='working'){
   ask.disabled=true;setPhase('turning');
  }else if(phase==='discovered'){
   ask.disabled=true;speech.classList.remove('is-visible');setPhase('preparing');
  }
 });

 function revealGift(){
  if(phase!=='ready')return;music();setPhase('revealing');gift.tabIndex=-1;speech.classList.remove('is-visible');
  enterBirthday();
 }
 gift.addEventListener('click',revealGift);
 function tick(now){
  const paused=document.body.classList.contains('motion-paused')||document.hidden;
  if(last&&!paused&&videoStage==='secret')elapsed+=Math.min(64,now-last);last=now;
  if(paused!==poseFrozen){poseAnimations.filter(animation=>Number(animation.currentTime||0)<220).forEach(animation=>paused?animation.pause():animation.play());poseFrozen=paused;}
  const age=elapsed-phaseAt,short=reduce.matches;
  if(videoStage==='secret'){
   if(phase==='turning'&&age>=(short?0:160))pose(true);
   if(phase==='turning'&&age>=(short?0:520)){setPhase('discovered');say('就不告诉你');ask.disabled=false;ask.innerHTML='让我看看嘛 <span>↗</span>';ask.focus({preventScroll:true});}
   if(phase==='preparing'&&age>=(short?0:240))pose(false);
   if(phase==='preparing'&&age>=(short?0:600)){setPhase('ready');say('好吧，给你看看吧');ask.hidden=true;gift.tabIndex=0;stage.querySelector('.secret-screen-hint').hidden=false;gift.focus({preventScroll:true});}
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
 Promise.all([...stage.querySelectorAll('img')].map(img=>img.decode())).then(()=>{ready=true;ask.disabled=false}).catch(()=>{ask.disabled=false;stage.querySelector('.secret-screen-hint').hidden=false;stage.querySelector('.secret-screen-hint').textContent='部分画面加载失败，可直接进去。'});
 window.secretOpening={get state(){return {phase,ready,elapsed,stage:videoStage}},reset:resetOpening};
 document.body.dataset.secretReady='true';
 if(!initialHash||initialHash==='#secret')goVideoStage('secret');else document.documentElement.classList.remove('secret-start');
})();







