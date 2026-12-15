const environmentAudio=new Audio();
environmentAudio.loop=true;
environmentAudio.preload='metadata';
environmentAudio.volume=.6;
const carHornAudio=new Audio('assets/ambience-car-horn.mp3');
carHornAudio.preload='metadata';
carHornAudio.volume=.85;
const environmentTracks=['hotpot',null,'drama','fishing','cooking','aquarium'];
const sceneBedAudio=new Audio();
sceneBedAudio.loop=true;
sceneBedAudio.preload='metadata';
sceneBedAudio.volume=.28;
const sceneBedTracks=['restaurant','street',null,'creek',null,null];
const musicBaseVolume=.098;
audio.volume=musicBaseVolume;
const volumeFades=new Map();
function fadeSceneVolume(track,target,duration=700,done){
 target=Math.max(0,Math.min(1,target));
 const previous=volumeFades.get(track);
 if(previous?.target===target)return;
 if(previous)cancelAnimationFrame(previous.frame);
 const fade={target,frame:0},from=track.volume;
 let elapsed=0,lastFrame=performance.now();
 volumeFades.set(track,fade);
 function step(now){
  if(volumeFades.get(track)!==fade)return;
  // Scene artwork may briefly occupy the main thread during entry. Resume the
  // ramp in small steps rather than jumping straight to the target afterwards.
  elapsed+=Math.min(64,Math.max(0,now-lastFrame));lastFrame=now;
  const p=Math.min(1,elapsed/duration),ease=p*p*(3-2*p);
  track.volume=from+(target-from)*ease;
  if(p<1)fade.frame=requestAnimationFrame(step);
  else{volumeFades.delete(track);done?.();}
 }
 fade.frame=requestAnimationFrame(step);
}
function stopSceneFade(track){const fade=volumeFades.get(track);if(fade)cancelAnimationFrame(fade.frame);volumeFades.delete(track);}
function fadeSceneTrack(track,volume){
 if(!track.paused){fadeSceneVolume(track,volume);return;}
 stopSceneFade(track);track.volume=0;
 track.play().then(()=>{if(sceneAudioCanPlay())fadeSceneVolume(track,volume);else track.pause();}).catch(()=>{if(track===environmentAudio)environmentToggle.textContent='♫ 点此播放环境音';});
}
function fadeOutSceneTrack(track){
 if(track.paused){stopSceneFade(track);track.volume=0;return;}
 fadeSceneVolume(track,0,450,()=>track.pause());
}
function balanceSceneAudio(){
 const hornActive=!carHornAudio.paused&&!carHornAudio.ended;
 const sceneActive=sceneAudioCanPlay();
 const monitorReady=environmentScene!==2||storyDialog.querySelector('.home-monitor.placed');
 const hasSound=sceneActive&&((environmentTracks[environmentScene]&&monitorReady&&!environmentAudio.ended)||sceneBedTracks[environmentScene]);
 if(sceneActive&&sceneBedTracks[environmentScene])fadeSceneVolume(sceneBedAudio,hornActive?.09:environmentScene===1?.42:.28);
 fadeSceneVolume(audio,hornActive&&sceneActive?Math.min(musicBaseVolume,.035):hasSound?Math.min(musicBaseVolume,.063):musicBaseVolume,hornActive?400:1100);
}
for(const track of [environmentAudio,sceneBedAudio,carHornAudio])for(const eventName of ['playing','pause','ended'])track.addEventListener(eventName,balanceSceneAudio);
let environmentScene=-1;
let environmentEnabled=true;
let hornPlayed=false;
let hornPending=false;
let hornPlayCount=0;
const environmentToggle=document.createElement('button');
environmentToggle.className='text-button';
environmentToggle.id='environment-toggle';
document.querySelector('.story-playback').append(environmentToggle);
function sceneAudioCanPlay(){
 return environmentEnabled&&storyDialog.open&&!storyPaused&&!document.body.classList.contains('motion-paused')&&!document.hidden;
}
function syncEnvironment(){
 environmentToggle.textContent=`♫ 环境音：${environmentEnabled?'开':'关'}`;
 environmentToggle.setAttribute('aria-pressed',String(environmentEnabled));
 if(sceneAudioCanPlay()){
  const monitorReady=environmentScene!==2||storyDialog.querySelector('.home-monitor.placed');
  if(environmentTracks[environmentScene]&&monitorReady&&!environmentAudio.ended)fadeSceneTrack(environmentAudio,.6);
  else fadeOutSceneTrack(environmentAudio);
  if(sceneBedTracks[environmentScene])fadeSceneTrack(sceneBedAudio,environmentScene===1?.42:.28);
  else fadeOutSceneTrack(sceneBedAudio);
  if(environmentScene===1&&hornPlayed){
   if(carHornAudio.ended&&hornPlayCount<2)playNextCarHorn();
   else if(!carHornAudio.ended)carHornAudio.play().catch(()=>{});
  }
 }else{
  fadeOutSceneTrack(environmentAudio);
  fadeOutSceneTrack(sceneBedAudio);
  carHornAudio.pause();
 }
 balanceSceneAudio();
}
function resetSceneAudio(){
 for(const track of [environmentAudio,sceneBedAudio]){stopSceneFade(track);track.volume=0;}
 environmentAudio.pause();
 sceneBedAudio.pause();
 carHornAudio.pause();
 carHornAudio.currentTime=0;
 hornPlayed=false;
 hornPending=false;
 hornPlayCount=0;
 environmentScene=currentStory;
 environmentAudio.loop=environmentScene!==2;
 const track=environmentTracks[environmentScene];
 if(track)environmentAudio.src=`assets/ambience-${track}.mp3`;
 else environmentAudio.removeAttribute('src');
 environmentAudio.load();
 const bedTrack=sceneBedTracks[environmentScene];
 if(bedTrack)sceneBedAudio.src=`assets/ambience-${bedTrack}.mp3`;
 else sceneBedAudio.removeAttribute('src');
 sceneBedAudio.load();
 syncEnvironment();
}
environmentToggle.onclick=()=>{
 environmentEnabled=!environmentEnabled;
 syncEnvironment();
};
const recordedAudioShowStory=showStory;
showStory=function(index){
 recordedAudioShowStory(index);
 resetSceneAudio();
};
videoElement('story-replay').addEventListener('click',resetSceneAudio);
videoElement('story-pause').addEventListener('click',syncEnvironment);
storyDialog.addEventListener('close',()=>{
 fadeOutSceneTrack(environmentAudio);
 fadeOutSceneTrack(sceneBedAudio);
 carHornAudio.pause();
 balanceSceneAudio();
});
document.addEventListener('visibilitychange',syncEnvironment);
storyDialog.addEventListener('story-furniture-placed',syncEnvironment);
document.addEventListener('pointerdown',()=>{
 if(storyDialog.open)syncEnvironment();
},{passive:true});
function playNextCarHorn(){
 if(!sceneAudioCanPlay()||environmentScene!==1||hornPending||hornPlayCount>=2)return;
 hornPending=true;
 carHornAudio.currentTime=0;
 carHornAudio.play().then(()=>{hornPlayed=true;hornPlayCount++;}).catch(()=>{}).finally(()=>{hornPending=false;});
}
carHornAudio.addEventListener('ended',playNextCarHorn);
setInterval(()=>{
 if(!sceneAudioCanPlay()||environmentScene!==1||hornPlayed||hornPending)return;
 if(Number(videoElement('drive-strip')?.value)<80)return;
 playNextCarHorn();
},160);
audio.addEventListener('play',()=>{stopSceneFade(audio);audio.volume=0;});
audio.addEventListener('playing',balanceSceneAudio);
audio.addEventListener('pause',()=>stopSceneFade(audio));
syncEnvironment();
