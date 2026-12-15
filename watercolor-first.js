/* First chapter only. Original birthday site is backed up and untouched.
 BRIEF: user's own Bahéli watercolor, opposing seated couple and full hotpot table.
 PALETTE: original ochre, cream, rust, muted brown; retain watercolor fibers.
 MOTION: whole-page hinge entry, tiny rigid head/arm turns, fixed girl's hands.
 LIFE: steam, boiling, paper clock and 4 subtle earth-tone hearts per click.
 AUDIO: parent scene-audio.js owns user MP3s; embedded study remains silent.
 QA: all seven chapters, seated joints, entry, aquarium approach/hug, mobile.
*/
(() => {
 const previousSetup=setupStoryInteraction;
 setupStoryInteraction=function(){
  if(currentStory!==0){storyDialog.classList.remove('watercolor-dialog');previousSetup();return;}
  previousSetup();
  storyDialog.classList.add('watercolor-dialog');
  const scene=document.getElementById('story-scene');
  scene.innerHTML='<div class="paper-theatre theatre-0 watercolor-theatre" aria-label="水彩八合里：两人隔桌坐在相对的长沙发椅上"><iframe class="watercolor-frame" title="八合里水彩互动场景" src="watercolor-first/index.html?layers=1&amp;rig=1&amp;embed=1&amp;v=motion-20261211" loading="eager"></iframe></div>';
  const iframe=scene.querySelector('iframe'),button=document.getElementById('continue-chat');
  let ready=false,queued=false,disposed=false,retryTimer,retry=false;
  function allowRetry(){
   if(disposed||ready)return;
   queued=false;retry=true;button.disabled=false;button.textContent='重新加载这一幕';
  }
  // Local file frames have an opaque origin. Keep the source-window check below
  // and use the wildcard target only for that local preview mode.
  const targetOrigin=location.protocol==='file:'?'*':location.origin;
  const send=action=>iframe.contentWindow?.postMessage({type:'watercolor-control',...action},targetOrigin);
  const sync=()=>send({action:'pause',paused:storyPaused||document.body.classList.contains('motion-paused')||document.hidden});
  const receive=event=>{
   if(disposed||event.source!==iframe.contentWindow||(location.protocol!=='file:'&&event.origin!==location.origin))return;
   if(event.data?.type==='watercolor-ready'){clearTimeout(retryTimer);ready=true;if(queued)send({action:'start'});sync();}
   if(event.data?.type==='watercolor-complete'){
    document.getElementById('story-line').textContent='';
    sceneInteracted=true;button.hidden=true;finishVideoMemory('');
   }
  };
  button.onclick=()=>{if(button.disabled)return;
   if(!ready){
    if(retry){retry=false;iframe.src=iframe.src;}
    retryTimer=setTimeout(allowRetry,12000);
   }
   button.disabled=true;button.textContent='两个人在聊…';sceneInteracted=true;queued=true;if(ready){send({action:'start'});sync();}};
  document.getElementById('story-copy').textContent='聊了很久，饭没怎么吃。';
  document.getElementById('story-line').textContent='';
  window.addEventListener('message',receive);
  const pauseButton=document.getElementById('story-pause');pauseButton.addEventListener('click',sync);
  document.addEventListener('visibilitychange',sync);
  const observer=new MutationObserver(sync);observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  const previousCleanup=memoryCleanup;
  memoryCleanup=()=>{disposed=true;clearTimeout(retryTimer);send({action:'pause',paused:true});window.removeEventListener('message',receive);pauseButton.removeEventListener('click',sync);document.removeEventListener('visibilitychange',sync);observer.disconnect();previousCleanup();};
 };
 const oldShow=showStory;
 showStory=function(index){storyDialog.classList.toggle('watercolor-dialog',index===0);oldShow(index);};
 const firstFilm=document.querySelector('.film-front');
 if(firstFilm){firstFilm.classList.add('watercolor-film');firstFilm.innerHTML='<img src="watercolor-first/assets/original.png" alt="八合里初次见面水彩画"><label>第一次吃饭</label>';}
 if(new URLSearchParams(location.search).has('preview-first')){
  document.querySelector('.opening-overlay')?.remove();
  setTimeout(()=>{goVideoStage('map');showStory(0);},200);
 }
})();

