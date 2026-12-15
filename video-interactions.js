const videoElement=identifier=>document.getElementById(identifier);
const collectedMemories=new Set();
let videoStage='intro';
let travelerStation=0;
let memoryCleanup=()=>{};
let activeVideoMemory=-1;
let memoryComplete=false;
let filmPosition=0;
let filmSealed=false;
let lastFilmDrag=0;
let fittedCandles=0;
let birthdayBlown=false;
const starNames=['吃好','睡好','开心'];
const stationNames=['八合里','半夜接我','一起搬家','溪边钓鱼','周末厨房','半夜的鱼缸'];
document.querySelectorAll('.story-node').forEach((node,index)=>{node.querySelector('strong').textContent=stationNames[index];});
const mainStage=videoElement('main');
document.body.dataset.stage='intro';
const introCopy=document.createElement('div');
introCopy.className='video-intro-copy';
introCopy.innerHTML='<span class="video-tag">OUR EVERYDAY</span><p class="paper-label">大咪，生日快乐。<br>翻一翻我们平时的日子。</p><p class="paper-subtitle">从一顿没怎么吃的火锅，<br>到每个两个人一起过的周末。</p>';
document.querySelector('.hero').append(introCopy);
const introButton=document.querySelector('.hero-copy>.button');
introButton.innerHTML='进入我们的世界 <span>✦</span>';
introButton.href='#map';
introButton.addEventListener('click',event=>{event.preventDefault();if(audio.paused)startMusic();goVideoStage('map');});
document.querySelector('.story-heading h2').textContent='我们的日常地图';
document.querySelector('.story-heading>p:not(.eyebrow)').innerHTML='按住两个人的小头像，拖到回忆小站。<br>也可以直接点小站，每一站都能打开故事。';
const collectionPanel=document.createElement('aside');
collectionPanel.className='map-collection paper torn';
collectionPanel.innerHTML='<p class="eyebrow">LOVE, COLLECTED</p><h3 id="collection-title">第一站，去八合里。</h3><p id="collection-copy">那顿饭没怎么吃，话倒是聊了很久。</p><p id="collection-count" role="status">已经收好 0 / 6 段小故事。</p><div class="collection-chips">'+stationNames.map((name,index)=>`<span data-collection="${index}">${name}</span>`).join('')+'</div><button class="text-button" id="next-station">牵着我们，到下一站 →</button><button class="button" id="open-film">收好故事，拉出时光胶卷</button><p class="stage-nav-hint">也可以用方向键移动头像，回车打开故事。</p>';
videoElement('our-stories').append(collectionPanel);
const traveler=document.createElement('button');
traveler.className='map-traveler';traveler.id='map-traveler';
traveler.setAttribute('aria-label','拖动两个人的头像到故事小站，或按方向键选择、回车打开');
traveler.innerHTML='<img src="assets/dami-birthday-portrait.webp" alt="大咪"><img src="assets/b26fbb2852899291.webp" alt="小咪"><span>牵着我们走 ♡</span>';
document.querySelector('.story-map').append(traveler);
const videoNav=document.createElement('nav');videoNav.className='video-nav';videoNav.setAttribute('aria-label','生日手账章节');
videoNav.innerHTML=[['intro','开场'],['map','恋爱地图'],['film','时光胶卷'],['birthday','生日小屋'],['gifts','礼物盲盒']].map(([stage,label])=>`<button data-stage-link="${stage}"${stage==='intro'?' class="active"':''}>${label}</button>`).join('');
mainStage.after(videoNav);
function goVideoStage(stage){
  if(!['intro','map','film','birthday','gifts'].includes(stage))return;
  videoStage=stage;document.body.dataset.stage=stage;
  document.querySelectorAll('[data-stage-link]').forEach(button=>button.classList.toggle('active',button.dataset.stageLink===stage));
  const selected={intro:document.querySelector('.hero'),map:videoElement('our-stories'),film:videoElement('video-film'),birthday:videoElement('video-birthday'),gifts:videoElement('gifts')}[stage];
  document.querySelectorAll('.stage-enter').forEach(element=>element.classList.remove('stage-enter'));
  if(selected){void selected.offsetWidth;selected.classList.add('stage-enter');}
  window.scrollTo({top:0,behavior:'instant'});
  if(stage==='map')requestAnimationFrame(()=>placeTraveler(travelerStation));
  if(stage==='film')requestAnimationFrame(()=>setFilmPosition(filmPosition));
  if(location.hash!==`#${stage}`)history.replaceState(null,'',`#${stage}`);
}
videoNav.addEventListener('click',event=>{const button=event.target.closest('[data-stage-link]');if(button)goVideoStage(button.dataset.stageLink);});
videoNav.addEventListener('pointerup',event=>{if(event.pointerType==='touch'){const button=event.target.closest('[data-stage-link]');if(button){event.preventDefault();goVideoStage(button.dataset.stageLink);}}});
document.querySelector('.brand')?.addEventListener('click',event=>{event.preventDefault();goVideoStage('intro');});
videoElement('next-station').addEventListener('click',()=>{const next=stories.findIndex((story,index)=>!collectedMemories.has(index));travelerStation=next<0?(travelerStation+1)%stories.length:next;placeTraveler(travelerStation);setTimeout(()=>showStory(travelerStation),480);});
videoElement('open-film').addEventListener('click',()=>goVideoStage('film'));
function placeTraveler(index){
  const node=document.querySelector(`[data-story="${index}"]`);if(!node)return;
  const mapRect=document.querySelector('.story-map').getBoundingClientRect();const nodeRect=node.getBoundingClientRect();
  if(!mapRect.width)return;
  traveler.style.left=`${Math.max(2,Math.min(78,(nodeRect.left-mapRect.left+nodeRect.width/2-traveler.offsetWidth/2)/mapRect.width*100))}%`;
  traveler.style.top=`${Math.max(8,(nodeRect.top-mapRect.top+25)/mapRect.height*100)}%`;
}
let travelerDrag=null;
traveler.addEventListener('pointerdown',event=>{if(event.button!==0)return;event.preventDefault();traveler.setPointerCapture(event.pointerId);traveler.classList.add('dragging');travelerDrag={x:event.clientX,y:event.clientY,moved:false};});
traveler.addEventListener('pointermove',event=>{if(!travelerDrag)return;const mapRect=document.querySelector('.story-map').getBoundingClientRect();travelerDrag.moved ||=Math.hypot(event.clientX-travelerDrag.x,event.clientY-travelerDrag.y)>8;traveler.style.left=`${Math.max(0,Math.min(mapRect.width-traveler.offsetWidth,event.clientX-mapRect.left-traveler.offsetWidth/2))}px`;traveler.style.top=`${Math.max(0,Math.min(mapRect.height-traveler.offsetHeight,event.clientY-mapRect.top-traveler.offsetHeight/2))}px`;});
function dropTraveler(event){
  if(!travelerDrag)return;const moved=travelerDrag.moved;travelerDrag=null;traveler.classList.remove('dragging');
  if(!moved){showStory(travelerStation);return;}
  let nearest=0;let distance=Infinity;
  document.querySelectorAll('.story-node').forEach((node,index)=>{const rect=node.getBoundingClientRect();const value=Math.hypot(event.clientX-rect.left-rect.width/2,event.clientY-rect.top-rect.height/2);if(value<distance){distance=value;nearest=index;}});
  travelerStation=nearest;placeTraveler(nearest);if(distance<150)showStory(nearest);
}
traveler.addEventListener('pointerup',dropTraveler);traveler.addEventListener('pointercancel',()=>{travelerDrag=null;traveler.classList.remove('dragging');placeTraveler(travelerStation);});
traveler.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(event.key)){event.preventDefault();travelerStation=(travelerStation+(['ArrowRight','ArrowDown'].includes(event.key)?1:stories.length-1))%stories.length;placeTraveler(travelerStation);}if(event.key==='Enter'||event.key===' '){event.preventDefault();showStory(travelerStation);}});
const originalShowMemory=showStory;
showStory=function(index){
  memoryCleanup();memoryCleanup=()=>{};activeVideoMemory=index;memoryComplete=false;
  originalShowMemory(index);
  visitedStories.clear();collectedMemories.forEach(value=>visitedStories.add(value));updateStoryStamps();
  travelerStation=index;placeTraveler(index);
  const copy=videoElement('story-copy');videoElement('story-scene').before(copy);
  videoElement('story-kicker').textContent=stationNames[index];videoElement('story-kicker').hidden=[0,5].includes(index);
  videoElement('story-dialog').scrollTop=0;
};
const originalUpdateStamps=updateStoryStamps;
updateStoryStamps=function(){
  originalUpdateStamps();
  videoElement('collection-count').textContent=`已经收好 ${collectedMemories.size} / ${stories.length} 段小故事。`;
  document.querySelectorAll('[data-collection]').forEach(chip=>chip.classList.toggle('collected',collectedMemories.has(Number(chip.dataset.collection))));
  const next=stories.findIndex((story,index)=>!collectedMemories.has(index));
  videoElement('collection-title').textContent=next<0?'六段日常，都收好了。':`下一站：${stationNames[next]}`;
  videoElement('collection-copy').textContent=next<0?'第一顿火锅、半夜见面、搬家、钓鱼、做饭和鱼缸。':stories[next].tag;
};
const collectMemoryButton=document.createElement('button');collectMemoryButton.className='button collect-memory';collectMemoryButton.id='collect-memory';collectMemoryButton.textContent='收好这一段日常';
document.querySelector('.story-paper').append(collectMemoryButton);
function collectCurrentMemory(){
  if(!memoryComplete||!storyDialog.open)return;
  collectedMemories.add(currentStory);visitedStories.add(currentStory);updateStoryStamps();
  const index=currentStory;closeStory();placeTraveler(index);sparkleAt(innerWidth/2,innerHeight/2);
}
collectMemoryButton.addEventListener('click',collectCurrentMemory);
collectMemoryButton.addEventListener('pointerup',event=>{if(event.pointerType==='touch'){event.preventDefault();collectCurrentMemory();}});
storyDialog.addEventListener('close',()=>{memoryCleanup();memoryCleanup=()=>{};});
function finishVideoMemory(text){
  memoryComplete=true;collectMemoryButton.disabled=false;
  const caption=videoElement('memory-caption');if(caption)caption.textContent=text;
  collectMemoryButton.textContent=collectedMemories.has(currentStory)?'再看了一遍 ✓':'收好这一段日常 ♡';
}
function videoMemoryPanel(hint,controls=''){
  const panel=videoElement('story-actions');
  panel.innerHTML=`<div class="direct-controls">${controls}</div><p class="replica-hint">${hint}</p><p class="memory-caption" id="memory-caption" role="status">亲手玩一下，把这一站收进手账。</p>`;
  collectMemoryButton.disabled=true;collectMemoryButton.textContent='收好这一段日常';
}
function insideZone(event,element){const rect=element.getBoundingClientRect();return event.clientX>=rect.left-12&&event.clientX<=rect.right+12&&event.clientY>=rect.top-12&&event.clientY<=rect.bottom+12;}
function installDragSource(source,target,onDrop){
  let drag=null;let ghost=null;let suppressClick=false;
  const removeGhost=()=>{ghost?.remove();ghost=null;target?.classList.remove('drop-highlight');};
  source.addEventListener('pointerdown',event=>{if(event.button!==0||source.disabled)return;event.preventDefault();source.setPointerCapture(event.pointerId);drag={x:event.clientX,y:event.clientY,moved:false};});
  source.addEventListener('pointermove',event=>{
    if(!drag)return;
    if(Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>5){drag.moved=true;if(!ghost){ghost=source.cloneNode(true);ghost.removeAttribute('id');ghost.classList.add('mini-drag-ghost');ghost.style.width=`${source.offsetWidth}px`;ghost.style.height=`${source.offsetHeight}px`;ghost.style.left='0';ghost.style.top='0';ghost.style.bottom='auto';ghost.disabled=false;document.body.append(ghost);}}
    if(ghost){ghost.style.left=`${event.clientX}px`;ghost.style.top=`${event.clientY}px`;}
    target?.classList.toggle('drop-highlight',insideZone(event,target));
  });
  source.addEventListener('pointerup',event=>{if(!drag)return;const moved=drag.moved;drag=null;removeGhost();suppressClick=true;setTimeout(()=>{suppressClick=false;},250);if((!moved||insideZone(event,target))&&!source.disabled)onDrop(event,moved);});
  source.addEventListener('pointercancel',()=>{drag=null;removeGhost();});
  source.addEventListener('click',event=>{if(!suppressClick&&event.detail===0&&!source.disabled)onDrop(event,false);});
  return removeGhost;
}
setupStoryInteraction=function(){
  clearInterval(interactionTick);interactionTick=null;
  const scene=videoElement('story-scene');scene.classList.remove('cooking','dinner-ready');
  let panel=videoElement('story-actions');if(!panel){panel=document.createElement('div');panel.id='story-actions';panel.className='story-actions';scene.after(panel);}
  if(currentStory===0)setupHotpotConversation(scene);
  if(currentStory===1)setupNightDrive(scene);
  if(currentStory===2)setupRoomDrops(scene);
  if(currentStory===3)setupFishingMemory(scene);
  if(currentStory===4)setupCookingDrops(scene);
  if(currentStory===5)setupAquariumHug(scene);
};
function setupHotpotConversation(scene){
  scene.innerHTML=stories[0].scene();
  videoMemoryPanel('点一下，让两个人接着聊。','<button id="continue-chat">接着聊</button>');
  let turns=0;
  const button=videoElement('continue-chat');
  button.onclick=()=>{turns++;sceneInteracted=true;scene.querySelector('.clay-stage').classList.toggle('chat-turn',turns%2===1);scene.querySelector('.clay-clock').style.transform=`rotate(${turns*90}deg)`;videoElement('story-line').textContent=stories[0].captions[Math.min(3,turns)];videoElement('memory-caption').textContent=['两个人一直聊。','又聊了很久。','桌上的饭没怎么动。'][Math.min(2,turns-1)];if(turns>=3){button.textContent='再聊一会';finishVideoMemory('聊了很久很久，饭没怎么吃。');}};
}
function setupAquariumHug(scene){
  scene.innerHTML=stories[5].scene();
  videoMemoryPanel('他坐在鱼缸前的矮椅上。点一下，从背后抱住他。','<button id="aquarium-hug">从背后抱抱他</button>');
  videoElement('aquarium-hug').onclick=()=>{scene.querySelector('.clay-stage').classList.add('aquarium-hugged');sceneInteracted=true;videoElement('story-line').textContent='我从背后抱住他。';videoElement('aquarium-hug').textContent='从背后抱着他';finishVideoMemory('他坐着看鱼，我从背后抱着他。');};
}
function setupFishingMemory(scene){
  scene.innerHTML=stories[3].scene();
  videoMemoryPanel('点一下，把鱼竿放到溪边。','<button id="cast-fishing-line">放下鱼竿</button>');
  videoElement('cast-fishing-line').onclick=()=>{scene.querySelector('.clay-stage').classList.add('line-cast');sceneInteracted=true;videoElement('story-line').textContent='大咪在溪边钓鱼，我待在车里。';videoElement('cast-fishing-line').textContent='鱼竿放好了';finishVideoMemory('他在溪边钓到一桶鱼，我待在车里。');};
}
function setupNightDrive(scene){
  scene.innerHTML=`<div class="direct-scene pickup-backdrop"><span class="night-moon">☾</span><span class="night-message">半夜，开车来接我。</span><span class="pickup-road"></span><div class="pickup-clay-girl">${clayPerson('girl')}</div><button class="direct-drag pickup-car" id="pickup-car" aria-label="向右拖动汽车，开到小咪身边">${clayCar()}</button></div>`;
  videoMemoryPanel('把小车拖到她身边，或滑动下面的纸带。','<input type="range" min="0" max="100" value="0" id="drive-strip" aria-label="开车接小咪的行程进度">');
  const car=videoElement('pickup-car');const slider=videoElement('drive-strip');let startX=null;let initial=0;
  const drive=value=>{const progress=Math.max(0,Math.min(100,value));slider.value=String(progress);const limit=Math.max(10,scene.clientWidth-car.offsetWidth-37);car.style.left=`${progress/100*limit}px`;car.classList.toggle('arrived',progress>=96);videoElement('memory-caption').textContent=progress<50?'大咪开车过来。':'快到见面的地方了。';if(progress>=96)finishVideoMemory('车到了，我们见了一面。');};
  slider.addEventListener('input',()=>drive(Number(slider.value)));
  car.addEventListener('pointerdown',event=>{event.preventDefault();car.setPointerCapture(event.pointerId);startX=event.clientX;initial=Number(slider.value);});
  car.addEventListener('pointermove',event=>{if(startX===null)return;const limit=Math.max(10,scene.clientWidth-car.offsetWidth-37);drive(initial+(event.clientX-startX)/limit*100);});
  car.addEventListener('pointerup',()=>{startX=null;});car.addEventListener('pointercancel',()=>{startX=null;});
}
function setupRoomDrops(scene){
  scene.innerHTML=`<div class="direct-scene room-interaction"><div class="room-placed-art">${stories[2].scene()}</div><div class="room-target target-desk" data-room-target="desk">电脑桌放这里</div><div class="room-target target-monitor" data-room-target="monitor">显示器</div><div class="room-target target-chair" data-room-target="chair">两把电脑椅</div></div>`;
  videoMemoryPanel('把小纸片拖到虚线框里，布置我们的家。也可以点一下放好。','<button class="furniture-drag" data-furniture="desk">电脑桌</button><button class="furniture-drag" data-furniture="monitor">显示器</button><button class="furniture-drag" data-furniture="chair">一黑一粉两把椅子</button>');
  const cleanups=[];let placed=0;
  scene.querySelector('.home-box').classList.add('placed');
  document.querySelectorAll('[data-furniture]').forEach(source=>{
    const item=source.dataset.furniture;const target=scene.querySelector(`[data-room-target="${item}"]`);
    cleanups.push(installDragSource(source,target,()=>{
      if(source.disabled)return;source.disabled=true;source.textContent='✓ '+source.textContent;target.hidden=true;
      scene.querySelectorAll(`.home-${item}`).forEach(element=>element.classList.add('placed'));placed++;
      videoElement('memory-caption').textContent='两把电脑椅，一把黑色，一把粉色。';
      if(placed===3)finishVideoMemory('电脑桌、显示器和两把电脑椅摆好了。经常一起看《大明王朝1566》。');
    }));
  });
  memoryCleanup=()=>cleanups.forEach(cleanup=>cleanup());
}
function setupCookingDrops(scene){
  scene.innerHTML=`<div class="direct-scene cooking-drop-scene">${stories[4].scene()}<div class="cooking-bowl" id="two-person-bowl"><strong>两个人的晚饭</strong><div class="bowl-contents" id="bowl-contents"></div></div><button class="direct-drag ingredient" style="left:23%" data-ingredient="羊排">羊排</button><button class="direct-drag ingredient" style="left:57%" data-ingredient="牛肉">牛肉</button></div>`;
  videoMemoryPanel('把羊排和牛肉拖到餐盘里，也可以点一下。');
  const contents=[];const cleanups=[];
  scene.querySelectorAll('[data-ingredient]').forEach(source=>{
    cleanups.push(installDragSource(source,videoElement('two-person-bowl'),()=>{
      if(source.disabled)return;source.disabled=true;source.classList.add('added');contents.push(source.dataset.ingredient);
      videoElement('bowl-contents').textContent=contents.join(' · ');
      videoElement('memory-caption').textContent=`餐盘里有了${contents.join("、")}。`;
      if(contents.length===2){scene.classList.add('meal-ready');finishVideoMemory('会做羊排，也会做牛肉。做好以后，两个人一起吃。');}
    }));
  });memoryCleanup=()=>cleanups.forEach(cleanup=>cleanup());
}
const filmPage=document.createElement('section');filmPage.id='video-film';filmPage.className='video-page';
filmPage.innerHTML='<span class="video-tag">OUR DAYS, ON FILM</span><h2 class="paper-label">把日子，慢慢拉成一卷</h2><p class="film-instructions">按住胶卷向左拉，点一下画面，可以翻到背面读细节。</p><div class="film-stage" id="film-stage"><div class="film-canister"><span>OUR DAYS<br><b>FILM</b></span></div><div class="film-strip" id="film-strip"></div></div><input class="film-range" id="film-range" type="range" min="0" max="100" value="0" aria-label="拉动时光胶卷"><div class="film-controls"><button id="pull-film">再拉出一格</button><label><input id="seal-film" type="checkbox">把胶片暂时藏好</label></div><p class="video-status" id="film-status">点一下画面，翻到背面看看。</p><p class="paper-subtitle">六段日常，按顺序放在这里。</p><button class="button" id="film-to-birthday">回家，给你过生日 ♡</button>';
mainStage.append(filmPage);
videoElement('film-strip').innerHTML=stories.map((story,index)=>`<button class="film-frame" data-film-frame="${index}" aria-label="翻看${stationNames[index]}的日常" aria-pressed="false"><div class="film-frame-inner"><div class="film-face film-front">${story.scene()}<label>0${index+1} · ${stationNames[index]} ♡</label></div><div class="film-face film-back"><span>${story.copy.split('\n')[2]||story.tag}</span><small>${stationNames[index]} · 我们的日常</small></div></div></button>`).join('');
function setFilmPosition(value){filmPosition=Math.max(0,Math.min(100,value));videoElement('film-range').value=String(filmPosition);const maximum=Math.max(0,videoElement('film-strip').scrollWidth-videoElement('film-stage').clientWidth+50);videoElement('film-strip').style.transform=`translateX(${filmSealed?videoElement('film-stage').clientWidth:-(filmPosition/100)*maximum}px)`;}
const filmStage=videoElement('film-stage');let filmDrag=null;
filmStage.addEventListener('pointerdown',event=>{if(event.button!==0||filmSealed)return;filmDrag={x:event.clientX,y:event.clientY,position:filmPosition,moved:false};});
filmStage.addEventListener('pointermove',event=>{if(!filmDrag)return;const distance=event.clientX-filmDrag.x;if(Math.abs(distance)>7){filmDrag.moved=true;filmStage.classList.add('dragging');filmStage.setPointerCapture(event.pointerId);const maximum=Math.max(1,videoElement('film-strip').scrollWidth-filmStage.clientWidth+50);setFilmPosition(filmDrag.position-distance/maximum*100);}});
function endFilmDrag(){if(filmDrag?.moved)lastFilmDrag=performance.now();filmDrag=null;filmStage.classList.remove('dragging');}
filmStage.addEventListener('pointerup',endFilmDrag);filmStage.addEventListener('pointercancel',endFilmDrag);
document.querySelectorAll('[data-film-frame]').forEach(frame=>frame.addEventListener('click',()=>{if(performance.now()-lastFilmDrag<250||filmSealed)return;const flipped=frame.classList.toggle('flipped');frame.setAttribute('aria-pressed',String(flipped));videoElement('film-status').textContent=flipped?'这是这一段日常的细节。':'点一下画面，翻到背面看看。';}));
videoElement('film-range').addEventListener('input',event=>setFilmPosition(Number(event.target.value)));
videoElement('pull-film').onclick=()=>setFilmPosition(filmPosition>=100?0:filmPosition+34);
videoElement('seal-film').addEventListener('change',event=>{filmSealed=event.target.checked;videoElement('film-strip').style.transition='transform .7s ease';setFilmPosition(filmPosition);videoElement('film-status').textContent=filmSealed?'胶片先收好，回忆还在。':'把胶卷慢慢拉开，再看看我们的日常。';setTimeout(()=>{videoElement('film-strip').style.transition='none';},720);});
videoElement('film-to-birthday').onclick=()=>goVideoStage('birthday');
const birthdayPage=document.createElement('section');birthdayPage.id='video-birthday';birthdayPage.className='video-page';
birthdayPage.innerHTML='<span class="video-tag">HAPPY BIRTHDAY, MY DEAR</span><h2 class="paper-label">大咪，生日快乐。</h2><p class="film-instructions">把小蜡烛拖到蛋糕上，再撒一点彩糖。<br>放好五根蜡烛，就可以许愿。</p><div class="video-birthday-stage" id="birthday-workspace"><img class="birthday-side-portrait" src="assets/dami-birthday-portrait.webp" alt="生日寿星大咪"><img class="birthday-side-portrait girl" src="assets/b26fbb2852899291.webp" alt="小咪"><div class="cake" id="replica-cake"><div class="icing"><b>♡</b><b>♡</b><b>♡</b></div><div class="cake-base"><span>HAPPY DAY</span></div><div class="cake-plate"></div><div class="cake-candle-target" id="cake-candle-target" aria-label="把蜡烛拖到蛋糕上"></div></div><div class="candle-dock" id="candle-dock">'+Array.from({length:5},(_,index)=>`<button class="candle-token" data-candle="${index}" aria-label="把第${index+1}根蜡烛放到蛋糕上"></button>`).join('')+'</div><p class="birthday-hint" id="candle-status" role="status">把小蜡烛拖到蛋糕上，也可以点一下。</p><button class="text-button" id="sprinkle-sugar">撒一点彩糖 ✧</button></div><section class="birthday-stars paper torn"><h3>新一岁的三个愿望</h3><div class="star-row">'+starNames.map((name,index)=>`<button class="wish-star" data-star="${index}" aria-pressed="false"><b>☆</b><span>${name}</span></button>`).join('')+'</div><p class="star-message" id="star-message">点亮三颗星，再许一个愿。</p></section><button class="button" id="replica-blow" disabled>许个愿，吹灭蜡烛</button><p class="birthday-hint" id="birthday-progress">点亮三颗星，插好五根蜡烛，就可以许愿啦。</p><div id="birthday-reveal" hidden><div class="ribbon-surprise" id="ribbon-surprise"><p>火锅、搬家、钓鱼、做饭。<br>翻完日常，再拆一份生日礼物。</p><button class="pull-ribbon" id="pull-ribbon" aria-label="向下拉丝带，拆开生日纸条">拉开<br>这里<br>♡</button></div><p class="replica-hint">捏住丝带向下拉，拆开回家的这一份惊喜。</p><button class="text-button" id="open-ribbon-accessible">点这里，也可以拆开纸条</button><article class="birthday-letter paper torn" id="birthday-letter" hidden><span class="video-tag">TO 大咪</span><h2>我的小朋友，生日快乐。</h2><p>第一次在八合里吃饭，聊了很久。<br>后来的半夜，是你开车来见我。</p><p>一起搬家，摆好电脑桌和显示器，<br>摆好一黑一粉两把电脑椅，用显示器看《大明王朝1566》。</p><p>去溪边时，你钓了一桶鱼，我待在车里。<br>周末自己做饭，做羊排，也做牛肉。</p><p>半夜，你看着上下两层鱼缸。<br>你坐在矮椅上，我从背后抱住你。</p><p>新的一岁，多吃好吃的，<br>多做喜欢的事，多开心一点。</p><p>还有，这里还有一份礼物，<br>选一个盒子，拆开看看。</p><button class="button" id="birthday-to-gifts">我的小朋友，来拆礼物 →</button><button class="text-button" id="birthday-fireworks">再放一场小烟花 ✧</button></article></div>';
mainStage.append(birthdayPage);
const candleColors=['#d0a29d','#a4bcc5','#bac29c','#e3be8d','#c3b4cb'];
const candleTarget=videoElement('cake-candle-target');
document.querySelectorAll('[data-candle]').forEach(source=>{
  installDragSource(source,candleTarget,(event,moved)=>{
    if(source.disabled||birthdayBlown)return;source.disabled=true;source.classList.add('fitted');
    const rect=candleTarget.getBoundingClientRect();
    let horizontal=20+Number(source.dataset.candle)*15;let vertical=37;
    if(moved){horizontal=Math.max(14,Math.min(86,(event.clientX-rect.left)/rect.width*100));vertical=Math.max(27,Math.min(49,(event.clientY-rect.top)/rect.height*100));}
    const existing=[...candleTarget.querySelectorAll('.placed-candle')].map(candle=>parseFloat(candle.style.left));
    if(existing.some(value=>Math.abs(value-horizontal)<9))horizontal=[20,35,50,65,80].find(value=>existing.every(position=>Math.abs(position-value)>=9))??horizontal;
    const candle=document.createElement('span');candle.className='placed-candle';candle.style.left=`${horizontal}%`;candle.style.top=`${vertical}%`;candle.style.setProperty('--candle-color',candleColors[Number(source.dataset.candle)]);candleTarget.append(candle);
    fittedCandles++;videoElement('candle-status').textContent=fittedCandles===5?'五根蜡烛放好了。':`已经放好 ${fittedCandles} / 5 根小蜡烛。`;updateBirthdayReady();
  });
});
const litStars=new Set();
document.querySelectorAll('[data-star]').forEach(button=>button.addEventListener('click',()=>{
  const index=Number(button.dataset.star);litStars.add(index);button.setAttribute('aria-pressed','true');button.querySelector('b').textContent='★';
  videoElement('star-message').textContent=['按时吃饭，多吃几顿好的。','晚上睡好。','做喜欢做的事。'][index];updateBirthdayReady();
}));
function updateBirthdayReady(){const ready=fittedCandles===5&&litStars.size===3;videoElement('replica-blow').disabled=!ready||birthdayBlown;videoElement('birthday-progress').textContent=ready?'蜡烛和小星星都准备好了，就等你许愿。':`五根蜡烛 ${fittedCandles}/5 · 三颗小星星 ${litStars.size}/3`;}
let sprinkleCount=0;
videoElement('sprinkle-sugar').onclick=()=>{
  const cake=videoElement('replica-cake');for(let index=0;index<16;index++){const sugar=document.createElement('i');sugar.className='cake-sprinkle';const horizontal=20+Math.random()*60;const vertical=28+Math.random()*26;sugar.style.left=`${horizontal}%`;sugar.style.top=`${vertical}%`;sugar.style.background=candleColors[index%5];cake.append(sugar);sugar.animate([{transform:'translateY(-35px) rotate(0)',opacity:0},{transform:`translateY(0) rotate(${Math.random()*90}deg)`,opacity:1}],{duration:450,fill:'forwards',delay:index*12});}
  sprinkleCount+=16;videoElement('candle-status').textContent=`撒下满满一把彩糖，蛋糕上已经有 ${sprinkleCount} 颗彩糖。`;
};
videoElement('replica-blow').onclick=()=>{
  if(fittedCandles!==5||litStars.size!==3||birthdayBlown)return;
  birthdayBlown=true;videoElement('replica-cake').classList.add('candles-out');videoElement('replica-blow').textContent='愿望藏好了，新的一岁要开心 ♡';videoElement('replica-blow').disabled=true;videoElement('birthday-progress').textContent='蜡烛吹灭了，生日快乐。';videoElement('birthday-reveal').hidden=false;celebrate();setTimeout(()=>videoElement('birthday-reveal').scrollIntoView({behavior:'smooth',block:'center'}),650);
};
let ribbonDrag=null;
const ribbon=videoElement('pull-ribbon');
function openBirthdayRibbon(){videoElement('ribbon-surprise').classList.add('open');videoElement('birthday-letter').hidden=false;videoElement('open-ribbon-accessible').hidden=true;sparkleAt(innerWidth/2,innerHeight/2);setTimeout(()=>videoElement('birthday-letter').scrollIntoView({behavior:'smooth',block:'start'}),600);}
ribbon.addEventListener('pointerdown',event=>{event.preventDefault();ribbon.setPointerCapture(event.pointerId);ribbonDrag=event.clientY;});
ribbon.addEventListener('pointermove',event=>{if(ribbonDrag===null)return;const distance=Math.max(0,event.clientY-ribbonDrag);ribbon.style.transform=`translateY(${distance}px)`;if(distance>65){ribbonDrag=null;openBirthdayRibbon();}});
ribbon.addEventListener('pointerup',()=>{ribbonDrag=null;if(!videoElement('ribbon-surprise').classList.contains('open'))ribbon.style.transform='none';});ribbon.addEventListener('pointercancel',()=>{ribbonDrag=null;ribbon.style.transform='none';});
videoElement('open-ribbon-accessible').onclick=openBirthdayRibbon;
videoElement('birthday-to-gifts').onclick=()=>goVideoStage('gifts');
videoElement('birthday-fireworks').onclick=()=>{celebrate();sparkleAt(innerWidth/2,innerHeight/2);};
function sparkleAt(horizontal,vertical){
  if(document.body.classList.contains('motion-paused'))return;
  let layer=videoElement('stage-sparkles');if(!layer){layer=document.createElement('div');layer.id='stage-sparkles';layer.className='stage-sparkles';layer.setAttribute('aria-hidden','true');document.body.append(layer);}
  for(let index=0;index<24;index++){const particle=document.createElement('span');particle.textContent=index%2?'♡':'✧';particle.style.left=`${horizontal}px`;particle.style.top=`${vertical}px`;const angle=index/24*Math.PI*2;particle.style.setProperty('--sx',`${Math.cos(angle)*(60+Math.random()*100)}px`);particle.style.setProperty('--sy',`${Math.sin(angle)*(60+Math.random()*100)}px`);layer.append(particle);particle.addEventListener('animationend',()=>particle.remove(),{once:true});}
}
window.addEventListener('resize',()=>{if(videoStage==='map')placeTraveler(travelerStation);if(videoStage==='film')setFilmPosition(filmPosition);});
updateStoryStamps();
if(['#map','#film','#birthday','#gifts'].includes(location.hash))goVideoStage(location.hash.slice(1));


