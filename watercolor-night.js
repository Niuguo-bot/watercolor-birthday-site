(() => {
 const assets='watercolor-night/assets/';
 const previousSetup=setupStoryInteraction;
 setupStoryInteraction=function(){
  storyDialog.classList.toggle('watercolor-night-dialog',currentStory===1);
  if(currentStory!==1){previousSetup();return;}
  memoryCleanup();memoryCleanup=()=>{};clearInterval(interactionTick);interactionTick=null;
  memoryComplete=false;
  const scene=document.getElementById('story-scene');scene.className='story-scene';
  let panel=document.getElementById('story-actions');
  if(!panel){panel=document.createElement('div');panel.id='story-actions';panel.className='story-actions';scene.after(panel);}
  scene.after(document.getElementById('story-copy'));
  scene.innerHTML=`<div class="wc-night-stage" aria-label="水彩夜景：你开着灰色宋 L DM-i 来接我">
   <svg viewBox="0 0 1330 1773" role="group" aria-label="拖动汽车或滑动下方纸带，让车开到女生身旁">
    <defs><radialGradient id="wc-night-ground-shadow"><stop stop-color="#242531" stop-opacity=".55"/><stop offset="1" stop-color="#242531" stop-opacity="0"/></radialGradient><radialGradient id="wc-night-lamp-glow"><stop stop-color="#ffdea1" stop-opacity=".13"/><stop offset="1" stop-color="#ffdea1" stop-opacity="0"/></radialGradient></defs>
    <image href="${assets}background.webp" width="1330" height="1773"/>
    <ellipse class="wc-night-glow" cx="1160" cy="1040" rx="175" ry="220" fill="url(#wc-night-lamp-glow)"/>
    <ellipse cx="1118" cy="1214" rx="47" ry="9" fill="url(#wc-night-ground-shadow)"/>
    <g class="wc-night-girl"><image href="${assets}girl-left-facing.png" x="1055.5" y="966" width="124.74" height="252"/></g>
    <g class="wc-night-car" id="pickup-car" role="button" tabindex="0" aria-label="向右拖动汽车，开到我身边；方向键也可以控制">
     <rect width="910" height="380" fill="transparent" pointer-events="all"/>
     <ellipse cx="455" cy="371" rx="466" ry="38" fill="url(#wc-night-ground-shadow)"/>
     <image class="wc-night-headlight" href="${assets}headlight.png" x="762" y="246" width="480" height="162" opacity=".3"/>
     <g transform="scale(.642)">
      <image href="${assets}car-body.png" width="1418" height="525"/>
      <g class="wc-night-wheel" data-wheel="rear"><image href="${assets}wheel-rear.png" x="179" y="347" width="232" height="242"/></g>
      <g class="wc-night-wheel" data-wheel="front"><image href="${assets}wheel-front.png" x="1022" y="344" width="232" height="242"/></g>
     </g>
     <rect class="wc-night-focus" x="-8" y="-8" width="930" height="404" rx="34"/>
    </g>
    <g class="wc-night-hearts" aria-hidden="true"></g>
   </svg>
  </div>`;
  videoMemoryPanel('拖动汽车','<input id="drive-strip" type="range" min="0" max="100" value="0" aria-label="开车接我的行程进度"><button type="button" class="wc-night-play" id="wc-night-play">让车开过来</button>');
  document.getElementById('story-copy').textContent='每次你开车来接我，我都很期待。';
  document.getElementById('story-line').textContent='';
  document.getElementById('memory-caption').textContent='';
  sceneInteracted=true;
  const stage=scene.firstElementChild,svg=stage.querySelector('svg'),car=document.getElementById('pickup-car');
  const slider=document.getElementById('drive-strip'),play=document.getElementById('wc-night-play');
  const wheels=[...stage.querySelectorAll('.wc-night-wheel')],hearts=stage.querySelector('.wc-night-hearts');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let target=0,progress=0,elapsed=0,arrivalTime=null,completed=false,autoDrive=false,drag=null,frame=0,previous=performance.now(),disposed=false;
  const paused=()=>storyPaused||document.body.classList.contains('motion-paused')||document.hidden;
  const setProgress=value=>{
   if(paused()){slider.value=String(target);return;}
   target=Math.max(0,Math.min(100,Number(value)||0));slider.value=String(target);
   if(reducedMotion){progress=target;render();}
  };
  const complete=()=>{
   if(completed)return;completed=true;autoDrive=false;arrivalTime=elapsed;
   play.disabled=true;play.textContent='车到了';
   car.setAttribute('aria-label','车到了。可以重播，再开一次。');
   stage.classList.add('arrived');
   document.getElementById('story-line').textContent='';
   finishVideoMemory('');
   const colors=['rose','apricot','clay'];
   hearts.innerHTML=colors.map((color,index)=>`<image href="${assets}heart-${color}.png" x="${1073+index*23}" y="955" width="${16+index*2}" height="20" opacity="0"/>`).join('');
  };
  const render=()=>{
   const position=-470+progress*5.6;
   car.setAttribute('transform',`translate(${position.toFixed(3)} 1000)`);
   const angle=(position+470)/(Math.PI*150)*360;
   wheels.forEach((wheel,index)=>wheel.setAttribute('transform',`rotate(${angle.toFixed(3)} ${index===0?295:1138} ${index===0?468:465})`));
   if(progress>=99.85)complete();
   const pulse=reducedMotion?0:Math.sin(elapsed*.8)*.025;
   stage.querySelector('.wc-night-glow').setAttribute('opacity',String(.86+pulse));
   const girlTurn=reducedMotion?0:-(Math.sin(elapsed*.7)*.12+Math.sin(progress/100*Math.PI)*.25);
   stage.querySelector('.wc-night-girl').setAttribute('transform',`rotate(${girlTurn.toFixed(3)} 1118 1217)`);
   if(arrivalTime!==null){
    [...hearts.children].forEach((heart,index)=>{
     const age=elapsed-arrivalTime-index*.18;
     heart.setAttribute('opacity',String(reducedMotion?0:Math.max(0,Math.min(1,age*5,(2.1-age)*1.8))*.7));
     heart.setAttribute('transform',`translate(${Math.sin(age*1.4+index)*5} ${-Math.max(0,age)*25})`);
    });
   }
  };
  const tick=now=>{
   if(disposed)return;
   const delta=Math.min((now-previous)/1000,.05);previous=now;
   if(!paused()){
    elapsed+=delta;
    if(autoDrive&&!completed){target=Math.min(100,target+delta*21);slider.value=String(target);}
    progress+= (target-progress)*(1-Math.exp(-delta*14));
    if(Math.abs(target-progress)<.035)progress=target;
    render();
   }
   frame=requestAnimationFrame(tick);
  };
  slider.oninput=()=>{autoDrive=false;setProgress(slider.value);};
  play.onclick=()=>{if(paused())return;autoDrive=!autoDrive;play.textContent=autoDrive?'正在开过来…':'让车开过来';};
  const coordinate=event=>{const point=new DOMPoint(event.clientX,event.clientY);return point.matrixTransform(svg.getScreenCTM().inverse()).x;};
  car.onpointerdown=event=>{
   if(paused()||completed||event.button!==0)return;
   event.preventDefault();autoDrive=false;play.textContent='让车开过来';
   car.setPointerCapture(event.pointerId);drag={position:coordinate(event),value:target};
  };
  car.onpointermove=event=>{if(drag&&!completed)setProgress(drag.value+(coordinate(event)-drag.position)/5.6);};
  car.onpointerup=car.onpointercancel=()=>{drag=null;};
  car.onkeydown=event=>{
   const values={ArrowRight:target+5,ArrowLeft:target-5,Home:0,End:100};
   if(event.key in values){event.preventDefault();if(!completed){autoDrive=false;setProgress(values[event.key]);}}
   if(event.key==='Enter'||event.key===' '){event.preventDefault();play.click();}
  };
  render();frame=requestAnimationFrame(tick);
  const soundObserver=new MutationObserver(()=>{if(storyDialog.open)syncEnvironment();});
  soundObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
  const previousCleanup=memoryCleanup;
  memoryCleanup=()=>{disposed=true;cancelAnimationFrame(frame);soundObserver.disconnect();drag=null;previousCleanup();};
  window.__watercolorNight={setProgress,get state(){return{target,progress,elapsed,completed,autoDrive,paused:paused()};}};
 };
 const previousShow=showStory;
 showStory=function(index){storyDialog.classList.toggle('watercolor-night-dialog',index===1);previousShow(index);};
 const secondFilm=document.querySelectorAll('.film-front')[1];
 if(secondFilm){secondFilm.classList.add('watercolor-film');secondFilm.innerHTML=`<img src="${assets}preview.png" alt="半夜，你开车来接我的水彩夜景"><label>半夜接我</label>`;}
 const secondNode=document.querySelector('.story-node[data-story="1"] .node-art');
 if(secondNode)secondNode.innerHTML=`<img class="watercolor-night-thumb" src="${assets}preview.png" alt="灰色宋 L DM-i 来接我">`;
 const badge=document.querySelector('.watercolor-version');if(badge)badge.textContent='水彩版 · 第一、二幕试映';
 if(new URLSearchParams(location.search).has('preview-second')){
  document.querySelector('.opening-overlay')?.remove();
  setTimeout(()=>{goVideoStage('map');showStory(1);},220);
 }
})();
