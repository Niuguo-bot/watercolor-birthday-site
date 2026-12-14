/* Both recorded computer sounds follow the existing character pose. */
(()=>{
 const stage=document.getElementById('secret-opening');if(!stage)return;
 const scene=stage.querySelector('.secret-scene'),focused=stage.querySelector('#secret-focused');
 const keyboard=new Audio('assets/secret-opening/keyboard.mp3'),click=new Audio('assets/secret-opening/mouse-click.mp3');
 const tracks=[keyboard,click],levels=[.16,.36],pending=new Set();
 tracks.forEach(track=>{track.loop=true;track.preload='auto';track.volume=0;});
 let enabled=false;
 const visible=()=>document.body.dataset.stage==='secret'&&!document.hidden&&!document.body.classList.contains('motion-paused');
 function sync(){
  enabled=visible()&&['working','preparing','ready'].includes(scene.dataset.phase)&&focused.classList.contains('is-visible');
  tracks.forEach((track,i)=>{
   if(enabled){
    if(!track.paused){fadeSceneVolume(track,levels[i],300);return;}
    if(pending.has(track))return;
    stopSceneFade(track);track.volume=0;pending.add(track);
    track.play().then(()=>{
     if(enabled)fadeSceneVolume(track,levels[i],180);else track.pause();
    }).catch(()=>{}).finally(()=>pending.delete(track));
   }else{
    // Pause immediately with the turn; preserve the playback position for return.
    stopSceneFade(track);track.pause();track.volume=0;
   }
  });
 }
 const previousGo=goVideoStage;
 goVideoStage=function(next){
  const wasSecret=document.body.dataset.stage==='secret';
  previousGo(next);
  if(document.body.dataset.stage==='secret')audio.pause();
  else if(wasSecret&&audio.paused)startMusic();
  sync();
 };
 document.addEventListener('pointerdown',sync,{passive:true});
 document.addEventListener('click',sync);
 tracks.forEach(track=>track.addEventListener('canplay',sync,{once:true}));
 document.addEventListener('keydown',sync);
 document.addEventListener('visibilitychange',sync);
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-stage','class']});
 new MutationObserver(sync).observe(scene,{attributes:true,attributeFilter:['data-phase']});
 new MutationObserver(sync).observe(focused,{attributes:true,attributeFilter:['class']});
 if(document.body.dataset.stage==='secret')audio.pause();
 sync();window.secretOpeningAudio={keyboard,click};
})();
