const clayPerson=(kind,extra='')=>`<div class="clay-person ${kind} ${extra}" aria-hidden="true"><i class="clay-hair"></i><i class="clay-head"><b></b><em></em></i><i class="clay-body"></i><i class="clay-arm arm-left"></i><i class="clay-arm arm-right"></i><i class="clay-leg leg-left"></i><i class="clay-leg leg-right"></i></div>`;
const clayCar=(person='boy')=>`<div class="clay-car-body"><div class="clay-car-window">${clayPerson(person)}</div><i class="car-wheel wheel-left"></i><i class="car-wheel wheel-right"></i><i class="car-lamp"></i></div>`;
const clayScene=(kind,content)=>`<div class="clay-stage ${kind}" role="img" aria-label="虚拟立体人物演绎的日常场景"><div class="clay-floor"></div>${content}</div>`;
const hotpotScene=()=>clayScene('hotpot-scene',`<span class="scene-sign">八合里</span><span class="clay-clock">◷</span>${clayPerson('boy')}${clayPerson('girl')}<span class="chat-dots dots-left">···</span><span class="chat-dots dots-right">···</span><div class="clay-table"><i class="hotpot"><b>⌁ ⌁</b></i><i class="clay-plate plate-left"></i><i class="clay-plate plate-right"></i></div>`);
const driveScene=()=>clayScene('drive-scene',`<span class="clay-moon">☾</span><div class="clay-road"></div><div class="mini-scene-car">${clayCar()}</div>${clayPerson('girl')}`);
const roomScene=()=>clayScene('room-scene',`<div class="room-window"></div><div class="home-desk clay-desk"></div><div class="home-monitor clay-monitor"><img class="monitor-drama-frame" src="assets/jiajing-reference.png" alt="你提供的《大明王朝1566》嘉靖剧照"><span class="monitor-drama-title">大明王朝1566</span></div><div class="home-chair clay-chair chair-black"><i></i></div><div class="home-chair clay-chair chair-pink"><i></i></div><div class="home-box clay-box">搬家</div>${clayPerson('boy')}${clayPerson('girl')}`);
const fishingScene=()=>clayScene('fishing-scene',`<div class="creek-water"></div><div class="creek-bank"></div><div class="fishing-parked-car">${clayCar('girl')}<span>小咪在车里</span></div>${clayPerson('boy','fisher')}<div class="fishing-rod"></div><div class="fishing-line"></div><div class="fishing-float"></div><div class="water-ripple"></div><div class="fish-bucket" aria-label="钓到的一桶鱼"><div class="bucket-fish"><i></i><i></i><i></i><i></i></div><span>一桶鱼</span></div>`);
const cookingScene=()=>clayScene('cooking-scene',`${clayPerson('boy')}${clayPerson('girl')}<div class="clay-counter"></div><div class="clay-pan"><i></i><b>⌁ ⌁</b></div><div class="meat-plate"><span>羊排</span><span>牛肉</span></div>`);
const aquariumScene=()=>clayScene('aquarium-scene',`<div class="aquarium-stack"><div class="fish-tank tank-upper"><i class="tank-fish fish-one"></i><i class="tank-fish fish-two"></i><i class="tank-bubbles"></i></div><div class="tank-shelf"></div><div class="fish-tank tank-lower"><i class="tank-fish fish-one"></i><i class="tank-fish fish-two"></i><i class="tank-fish fish-three"></i></div><div class="tank-stand"></div></div><div class="aquarium-stool"><i></i><i></i></div>${clayPerson('girl','aquarium-girl')}${clayPerson('boy','aquarium-boy')}<svg class="back-hug-arms" viewBox="0 0 80 45" aria-hidden="true"><path d="M70 4Q55 23 18 23M69 17Q50 38 12 32" fill="none" stroke="#c89585" stroke-width="10" stroke-linecap="round"/><path d="M18 23l-8-1m2 10l-8-2" stroke="#eac6a6" stroke-width="9" stroke-linecap="round"/></svg><div class="aquarium-floor-glow"></div>`);
const stories=[
 {title:'第一次见你',label:'八合里 · 初次见面',tag:'聊了很久，饭没怎么吃。',copy:'第一次见面，约在八合里吃火锅。\n两个人聊了很久很久。\n饭没怎么吃。',captions:['第一次见面，约在八合里。','两个人一直聊。','聊了很久很久。','饭没怎么吃。'],scene:hotpotScene},
 {title:'半夜，开车来接我。',label:'半夜接我',tag:'大咪半夜开车来接我见面。',copy:'半夜，大咪开车来接我。\n我们见了一面。\n车开过来，人也见到了。',captions:['半夜。','大咪开车过来。','车到了。','我们见了一面。'],scene:driveScene},
 {title:'一起搬新家。',label:'一起搬家',tag:'电脑桌、显示器，还有黑色和粉色的两把电脑椅。',copy:'我们一起搬家，布置屋子里的一切。\n摆好电脑桌和显示器，两把电脑椅，一黑一粉。\n经常一起看《大明王朝1566》，陈宝国演嘉靖。',captions:['一起把东西搬进来。','摆好电脑桌。','放上显示器，摆好一黑一粉两把电脑椅。','用显示器看《大明王朝1566》。'],scene:roomScene},
 {title:'周末，去溪边钓鱼。',label:'溪边钓鱼',tag:'大咪在溪边钓鱼，我待在车里。',copy:'我总是陪大咪去溪边钓鱼。\n他去溪边，我待在车里。\n车停在岸边，他钓到了一桶鱼。',captions:['一起去溪边。','大咪拿着鱼竿。','我待在车里。','岸边放着钓到的一桶鱼。'],scene:fishingScene},
 {title:'周末，自己做饭。',label:'周末厨房',tag:'会做羊排，也会做牛肉。',copy:'周末，我做饭，你在旁边。\n会做羊排，也会做牛肉。\n做好以后，两个人一起吃。',captions:['周末，自己做饭。','这次做羊排。','也会做牛肉。','两个人一起吃。'],scene:cookingScene},
 {title:'半夜的鱼缸。',label:'半夜的鱼缸',tag:'他坐在矮椅上看鱼，我从背后抱住他。',copy:'半夜，他喜欢安静地看着黑暗中的鱼缸。\n鱼缸上下两层，里面都有鱼。\n他坐在前面的矮椅上，我从背后抱住他。',captions:['半夜，屋里很暗。','他坐在矮椅上，看着上下两层鱼缸。','两层缸里都有鱼在游。','我从背后抱住他。'],scene:aquariumScene}
];
const mapIcons=[
 `<ellipse cx="66" cy="86" rx="46" ry="5" fill="#cbb795" opacity=".3"/><path d="M18 25h94v46H18Z" fill="#f1d5b6"/><path d="M13 27l8-15h88l8 15Z" fill="#b77864"/><path d="M21 14v13m15-13v13m15-13v13m15-13v13m15-13v13m15-13v13m15-13v13" stroke="#eed9bc" stroke-width="4"/><rect x="38" y="31" width="54" height="19" rx="3" fill="#fff4dc"/><text x="65" y="44" text-anchor="middle" font-size="11" fill="#92624c" stroke="none">八合里</text><path d="M33 67h64l-7 16H41Z" fill="#c68a6b"/><ellipse cx="65" cy="66" rx="32" ry="10" fill="#eac88f"/><ellipse cx="65" cy="66" rx="25" ry="6" fill="#b77a51"/><path d="M50 65h8m12-2h8m-15 7h7" stroke="#f0d5a0" stroke-width="3"/><path class="map-steam" d="M54 57q-7-7 0-13m15 13q-7-7 0-13m14 13q-7-7 0-13" fill="none" stroke="#fff6df"/><path d="M25 59l10 5m70-5l-10 5" fill="none"/><path d="M15 49l9 7m90-7l-9 7" stroke="#9b7256"/>`,
 `<path d="M12 78q44-18 108 0v10H12Z" fill="#c9c1b0" stroke="none"/><path d="M20 84h14m13 0h14m13 0h14m13 0h12" stroke="#fff3d6" stroke-width="2"/><circle cx="100" cy="23" r="15" fill="#e9c98c" stroke="none"/><circle cx="107" cy="18" r="13" fill="#e6e9e2" stroke="none"/><path class="map-twinkle" d="M27 17v10m-5-5h10m42-9v6m-3-3h6" stroke="#b49c70"/><g class="map-mini-car"><path d="M22 58l17-24h43l20 24h10v20H17V62q0-4 5-4Z" fill="#9cb9bc"/><path d="M43 40h15v18H31Zm22 0h14l14 18H65Z" fill="#f4e6c9"/><path d="M58 41v17m40 6h11" stroke="#e7d8b7"/><circle cx="38" cy="78" r="10" fill="#626c70"/><circle cx="93" cy="78" r="10" fill="#626c70"/><circle cx="38" cy="78" r="4" fill="#dedacc"/><circle cx="93" cy="78" r="4" fill="#dedacc"/><path d="M110 61l15-6v17l-15-5Z" fill="#f5dea2" opacity=".6" stroke="none"/></g>`,
 `<path d="M14 47L65 9l51 38" fill="#b7836c" stroke="#a47a62" stroke-width="3"/><path d="M23 43v43h84V43L65 16Z" fill="#ead7b7"/><path d="M35 57h47v5H35Zm5 5v23m37-23v23" fill="#b28e6b"/><rect x="44" y="33" width="36" height="24" rx="2" fill="#677d84"/><rect x="48" y="37" width="28" height="16" fill="#bbcfcc" stroke="none"/><path d="M62 57v4m-8 0h16" stroke="#677d84"/><path d="M87 60q10-4 13 2v13H85V64q0-3 2-4Z" fill="#8d9fa2"/><path d="M83 76h20m-10 0v10m-8 0h16" stroke="#75898d" stroke-width="3"/><path d="M15 71h24v18H15Z" fill="#d0ac7e"/><path d="M27 71v18m-12-18l5-6h24l-5 6" fill="none"/><path d="M52 25h25" stroke="#f4e7d0"/>`,
 `<path d="M8 72q22-26 49-13t65-11v40H8Z" fill="#b2c8c4" stroke="none"/><path d="M8 67q25-27 49-11L45 89H8Z" fill="#c7c09f" stroke="none"/><path class="map-water" d="M66 70h17m12-10h16M53 83h20m17-5h23" fill="none" stroke="#edf2e4"/><g transform="translate(-2 9) scale(.61)"><path d="M24 58l17-24h43l20 24h10v20H19V62q0-4 5-4Z" fill="#a1bcb9"/><path d="M45 40h15v18H33Zm22 0h14l14 18H67Z" fill="#f6ead0"/><circle cx="40" cy="78" r="9" fill="#677575"/><circle cx="95" cy="78" r="9" fill="#677575"/></g><path d="M58 74L96 18" stroke="#96795c" stroke-width="3"/><path d="M96 18L102 68" stroke="#ae9c7e" fill="none" stroke-width="1"/><path class="map-float" d="M102 65v10" stroke="#b97962" stroke-width="3"/><ellipse class="map-ripple" cx="102" cy="76" rx="10" ry="3" fill="none" stroke="#edf2e4"/><path d="M18 25q8-6 16 0m2-8q7-5 14 0" fill="none" stroke="#adbea9"/>`,
 `<path d="M18 87h97" stroke="#c7b18e"/><rect x="21" y="22" width="89" height="59" rx="4" fill="#e7d8bb"/><path d="M25 48h81m-64-22v49m21-49v49m21-49v49" stroke="#f9eed8" stroke-width="2"/><path d="M29 69h68l-7 13H37Z" fill="#81998e"/><ellipse cx="63" cy="68" rx="34" ry="9" fill="#a9b8a1"/><ellipse cx="63" cy="68" rx="27" ry="5" fill="#6c8276"/><path d="M96 68l19-6" stroke="#778f83" stroke-width="6"/><path d="M47 65l7-3 7 5-6 5-8-3Z" fill="#b77e56"/><path d="M71 64q8-5 12 2l-3 5-11-1Z" fill="#aa6b4c"/><path d="M54 63l-5-8m-2 1l5-3" stroke="#ead8b6" stroke-width="3"/><path class="map-steam" d="M49 51q-6-7 0-14m15 14q-6-7 0-14m15 14q-6-7 0-14" fill="none" stroke="#b39e7d"/><path d="M17 29v17m-4-17v7m8-7v7" stroke="#ad9170"/>`,
 `<rect x="28" y="12" width="75" height="32" rx="3" fill="#a6c4c7"/><rect x="28" y="51" width="75" height="32" rx="3" fill="#8eafb9"/><path d="M25 46h81m-81 39h81M31 87v6m69-6v6" stroke="#9b8065" stroke-width="4"/><path d="M34 19h62m-62 39h62" stroke="#e6f0df"/><g fill="#e6c590"><path d="M47 27q10-8 17 0-7 8-17 0l-6-5v10Z"/><path d="M76 32q8-6 13 0-5 6-13 0l-5-4v8Z"/><path d="M48 65q10-8 17 0-7 8-17 0l-6-5v10Z"/><path d="M77 73q8-6 13 0-5 6-13 0l-5-4v8Z"/></g><path class="map-water" d="M35 37h10m35 1h12m-56 39h9" stroke="#e5e9d7"/><circle cx="90" cy="23" r="2" fill="none" stroke="#dbe6d9"/><circle cx="37" cy="62" r="2" fill="none" stroke="#dbe6d9"/>`
];
stories.forEach((story,index)=>{story.icon=`<g class="map-sticker" stroke="#927c63" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${mapIcons[index]}</g>`;});
const storyDialog=document.getElementById('story-dialog');
const storyElement=identifier=>document.getElementById(identifier);
const visitedStories=new Set();
let currentStory=0;
let sceneInteracted=false;
let storyElapsed=0;
let previousStoryFrame=0;
let storyPaused=false;
let storyOrigin=null;
let interactionTick=null;
function setupStoryInteraction(){}
storyElement('story-nodes').innerHTML=stories.map((story,index)=>`<button class="story-node" data-story="${index}" aria-label="打开第${index+1}段日常：${story.label}"><span class="node-number">0${index+1}</span><span class="node-art"><svg viewBox="0 0 130 100" aria-hidden="true">${story.icon}</svg></span><strong>${story.label}</strong><small>点开这一站 ↗</small></button>`).join('');
function updateStoryStamps(){
 storyElement('story-stamps').innerHTML=stories.map((story,index)=>`<span class="${visitedStories.has(index)?'collected':''}">0${index+1}</span>`).join('');
 storyElement('story-progress').textContent=`已收好 ${visitedStories.size} / ${stories.length} 段日常。`;
 document.querySelectorAll('.story-node').forEach(button=>button.classList.toggle('visited',visitedStories.has(Number(button.dataset.story))));
}
function restartStory(){
 storyElapsed=0;previousStoryFrame=0;sceneInteracted=false;
 storyElement('story-scene').innerHTML=stories[currentStory].scene();
 storyElement('story-line').textContent=stories[currentStory].captions[0];
 storyPaused=false;storyDialog.classList.remove('story-frozen');
 storyElement('story-pause').textContent='Ⅱ 暂停这一幕';storyElement('story-pause').setAttribute('aria-pressed','false');
 setupStoryInteraction();
}
function showStory(index){
 currentStory=index;visitedStories.add(index);updateStoryStamps();
 const story=stories[index];
 storyElement('story-kicker').textContent=`我们的日常 · 0${index+1}`;
 storyElement('story-title').textContent=story.title;
 storyElement('story-copy').textContent=story.copy;
 storyElement('story-page').textContent=`0${index+1} / 0${stories.length}`;
 storyElement('story-prev').disabled=index===0;
 storyElement('story-next').textContent=index===stories.length-1?'回到地图':'下一段日常 →';
 restartStory();
 if(!storyDialog.open){storyOrigin=document.activeElement;storyDialog.showModal();document.body.classList.add('modal-open');}
 storyDialog.scrollTop=0;
}
function closeStory(){storyDialog.close();syncPageLock();storyOrigin?.focus();}
document.querySelectorAll('.story-node').forEach(button=>button.addEventListener('click',()=>showStory(Number(button.dataset.story))));
storyElement('story-close').addEventListener('click',closeStory);
storyElement('story-prev').addEventListener('click',()=>{if(currentStory>0)showStory(currentStory-1);});
storyElement('story-next').addEventListener('click',()=>{if(currentStory<stories.length-1)showStory(currentStory+1);else closeStory();});
storyElement('story-replay').addEventListener('click',restartStory);
storyElement('story-pause').addEventListener('click',()=>{
 storyPaused=!storyPaused;storyDialog.classList.toggle('story-frozen',storyPaused);
 storyElement('story-pause').textContent=storyPaused?'▶ 继续这一幕':'Ⅱ 暂停这一幕';
 storyElement('story-pause').setAttribute('aria-pressed',String(storyPaused));
});
storyDialog.addEventListener('close',()=>{previousStoryFrame=0;clearInterval(interactionTick);syncPageLock();});
storyDialog.addEventListener('click',event=>{if(event.target===storyDialog)closeStory();});
function storyTimeline(now){
 if(storyDialog.open){
  if(previousStoryFrame&&!storyPaused&&!document.body.classList.contains('motion-paused'))storyElapsed+=Math.min(now-previousStoryFrame,100);
  if(!sceneInteracted)storyElement('story-line').textContent=stories[currentStory].captions[Math.min(3,Math.floor(storyElapsed/2900))];
  previousStoryFrame=now;
 }else previousStoryFrame=0;
 requestAnimationFrame(storyTimeline);
}
updateStoryStamps();requestAnimationFrame(storyTimeline);


