const gifts = [
  {animal:'rabbit',name:'蝴蝶结兔兔',hint:'一份打好蝴蝶结的小秘密',title:'Bose 头戴式耳机',icon:'🎧',message:'一副头戴式耳机，平时听歌的时候用。'},
  {animal:'dog',name:'摇尾巴狗狗',hint:'快乐藏好了，就等拆开',title:'一张油卡',icon:'⛽',message:'车要加油的时候，就用这张卡。'},
  {animal:'fox',name:'眯眯眼狐狸',hint:'嘿嘿，猜不到我藏了什么吧',title:'DJI Action 5 Pro',icon:'📷',message:'把好玩的日子拍下来。以后翻到这些画面，还能再开心一次。'},
  {animal:'cat',name:'爱心猫猫',hint:'小小的盒子，封好了',title:'一封写给大咪的信',icon:'💌',message:'一封纸质的信，留给你拆开看。'}
];
const byId = identifier => document.getElementById(identifier);
const giftDialog = byId('gift-dialog');
const audio = byId('audio');
const animatedImages = [...document.querySelectorAll('[data-animated]')];
let chosen = null;
let pending = null;
let busy = false;
let previousFocus = null;
let musicPending = false;
function giftArt(gift) { return `<div class="gift-art" aria-hidden="true"><svg><use href="#${gift.animal}"/></svg><span class="box"></span></div>`; }
byId('gift-grid').innerHTML = gifts.map((gift,index) => `<button class="gift-card" data-index="${index}" aria-label="选择${gift.name}盲盒"><span class="gift-number">SECRET NO. 0${index+1}</span>${giftArt(gift)}<strong>${gift.name}</strong><small>${gift.hint}</small><span class="open-tag">挑选这一盒 ↗</span></button>`).join('');
function celebrate(container = byId('confetti')) {
  if (document.body.classList.contains('motion-paused')) return;
  const colors = ['#b5786c','#9aafac','#c8ac69','#b8bf9a','#eed4bc'];
  for(let index = 0; index < 65; index++) {
    const particle = document.createElement('span');
    particle.textContent = index % 4 === 0 ? '♡' : index % 7 === 0 ? '✦' : '';
    Object.assign(particle.style,{left:`${Math.random()*100}%`,color:colors[index%colors.length],background:particle.textContent?'transparent':colors[index%colors.length],width:particle.textContent?'15px':'6px',height:particle.textContent?'18px':'10px',animationDelay:`${Math.random()*.6}s`,animationDuration:`${2.2+Math.random()*1.5}s`});
    particle.style.setProperty('--drift',`${Math.random()*160-80}px`);
    container.append(particle);
    particle.addEventListener('animationend',()=>particle.remove(),{once:true});
  }
}
function syncPageLock(){document.body.classList.toggle('modal-open',Boolean(document.querySelector('dialog[open]')));}
function closeGift(){if(busy)return;giftDialog.close();syncPageLock();previousFocus?.focus();}
function showGift(index) {
  if(busy)return;
  pending=index;
  previousFocus=document.activeElement;
  const gift=gifts[index];
  const revealed=chosen!==null;
  byId('dialog-kicker').textContent=revealed?'锵锵！大咪抽中了':'大咪的生日手气 · 待揭晓';
  byId('dialog-title').textContent=revealed?gift.title:`就选${gift.name}？`;
  byId('dialog-copy').textContent=revealed?gift.message:'盒子只能拆一个。选好了，就不许反悔啦。';
  byId('dialog-art').innerHTML=revealed?revealArt(gift):giftArt(gift);
  byId('dialog-confirm').hidden=revealed;
  byId('dialog-peek').hidden=!revealed;
  byId('dialog-cancel').textContent=revealed?'收好这份生日手气':'等等，再想一下';
  giftDialog.showModal();syncPageLock();
}
function revealArt(gift){return `<img class="reveal-sticker" src="assets/a2747ffa620dc344.webp" alt="生日庆祝小熊"><div class="reveal-icon">${gift.icon}</div>`;}
document.querySelectorAll('.gift-card').forEach(button=>button.addEventListener('click',()=>showGift(Number(button.dataset.index))));
byId('dialog-confirm').addEventListener('click',async()=>{
  if(busy||chosen!==null)return;
  chosen=pending;busy=true;
  const gift=gifts[chosen];
  byId('dialog-confirm').disabled=true;
  byId('dialog-confirm').textContent='正在拆开小秘密……';
  const art=byId('dialog-art');
  art.animate([{transform:'rotate(-6deg)'},{transform:'rotate(6deg)'},{transform:'rotate(-6deg)'},{transform:'rotate(0)'}],{duration:700,iterations:1});
  await new Promise(resolve=>setTimeout(resolve,760));
  byId('dialog-kicker').textContent='锵锵！大咪抽中了';
  byId('dialog-title').textContent=gift.title;
  byId('dialog-copy').textContent=gift.message;
  art.innerHTML=revealArt(gift);
  byId('dialog-confirm').hidden=true;
  byId('dialog-confirm').disabled=false;
  byId('dialog-peek').hidden=false;
  byId('dialog-cancel').textContent='收好这份生日手气';
  document.querySelectorAll('.gift-card').forEach((button,index)=>{button.disabled=index!==chosen;button.classList.toggle('chosen',index===chosen);button.classList.toggle('dimmed',index!==chosen);if(index===chosen)button.querySelector('.open-tag').textContent='✓ 已选中 · 再看一眼';});
  byId('selection-title').textContent=gift.title;byId('selection').hidden=false;byId('peek').hidden=false;
  byId('gift-hint').textContent='生日手气不错嘛，眼光跟小咪一样好。';
  const particles=document.createElement('div');particles.className='dialog-confetti';giftDialog.append(particles);celebrate(particles);setTimeout(()=>particles.remove(),4600);
  busy=false;byId('dialog-peek').focus();
});
byId('dialog-close').addEventListener('click',closeGift);
byId('dialog-cancel').addEventListener('click',closeGift);
giftDialog.addEventListener('cancel',event=>{if(busy){event.preventDefault();return;}queueMicrotask(syncPageLock);});
giftDialog.addEventListener('close',syncPageLock);
giftDialog.addEventListener('click',event=>{if(event.target===giftDialog)closeGift();});
byId('see-again').addEventListener('click',()=>showGift(chosen));
function showArchive(){
  if(chosen===null)return;
  closeGift();
  byId('archive-list').innerHTML=gifts.map((gift,index)=>`<article class="archive-item"><small>NO. 0${index+1}${index===chosen?' · ✓ 大咪选中的这一份':''}</small><h3>${gift.icon} ${gift.title}</h3><p>${gift.message}</p></article>`).join('');
  byId('all-gifts').hidden=false;byId('all-gifts').scrollIntoView({behavior:'smooth',block:'start'});
}
byId('dialog-peek').addEventListener('click',showArchive);byId('peek').addEventListener('click',showArchive);
byId('blow').addEventListener('click',()=>{
  if(!byId('wish').classList.contains('blown')){
    byId('wish').classList.add('blown');celebrate();
    byId('wish-status').textContent='愿望收到！新的一岁，好事正在路上。';
    byId('blow').innerHTML='愿望藏好，去选礼物 <span>↓</span>';
    if(audio.paused)startMusic();
  }else{byId('giftChapter').scrollIntoView({behavior:'smooth'});}
});
document.querySelectorAll('.portrait').forEach(button=>button.addEventListener('click',()=>celebrate()));
byId('finale-open').addEventListener('click',()=>{byId('finale').showModal();syncPageLock();});
byId('finale-close').addEventListener('click',()=>{byId('finale').close();syncPageLock();});
byId('finale').addEventListener('cancel',()=>queueMicrotask(syncPageLock));
byId('finale').addEventListener('close',syncPageLock);
byId('reset').addEventListener('click',()=>{location.reload();});
async function startMusic(){
  if(document.body.dataset.stage==='secret'||(!document.body.dataset.stage&&(!location.hash||location.hash==='#secret')))return;
  if(musicPending)return;
  musicPending=true;byId('music').textContent='♫ 音乐准备中…';
  try{await audio.play();}catch{byId('music').textContent='♫ 点此重试音乐';}finally{musicPending=false;}
}
byId('music').addEventListener('click',()=>{if(audio.paused)startMusic();else audio.pause();});
audio.addEventListener('playing',()=>{byId('music').textContent='Ⅱ 暂停音乐';byId('music').setAttribute('aria-pressed','true');});
audio.addEventListener('pause',()=>{byId('music').textContent='♫ 开启音乐';byId('music').setAttribute('aria-pressed','false');byId('lyrics').classList.remove('visible');});
audio.addEventListener('waiting',()=>{if(!audio.paused)byId('music').textContent='♫ 音乐缓冲中…';});
audio.addEventListener('error',()=>{byId('music').textContent='♫ 点此重试音乐';});
function updateLyrics(){
  const line=window.birthdayLyrics.find(segment=>audio.currentTime>=segment.start&&audio.currentTime<segment.end);
  const visible=Boolean(line&&!audio.paused&&audio.readyState>=2);
  byId('lyrics').classList.toggle('visible',visible);
  if(visible){byId('lyric-text').textContent=line.text;byId('lyric-ink').textContent=line.text;const percent=Math.min(100,Math.max(0,(audio.currentTime-line.start)/(line.end-line.start)*100));byId('lyric-ink').style.clipPath=`inset(0 ${100-percent}% 0 0)`;}
  requestAnimationFrame(updateLyrics);
}
updateLyrics();
byId('begin-story').addEventListener('click',()=>{byId('opening-gate').hidden=true;audio.currentTime=0;startMusic();});
if(location.hash&&location.hash!=='#secret')audio.play().then(()=>{byId('opening-gate').hidden=true;}).catch(()=>{});
const animationFrames=new Map();
byId('motion').addEventListener('click',()=>{
  const paused=document.body.classList.toggle('motion-paused');
  byId('motion').textContent=paused?'继续动画':'暂停动画';byId('motion').setAttribute('aria-pressed',String(paused));
  animatedImages.forEach(image=>{
    if(paused){try{const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;canvas.getContext('2d').drawImage(image,0,0);animationFrames.set(image,image.src);image.src=canvas.toDataURL('image/png');}catch{image.style.visibility='hidden';}}
    else{if(animationFrames.has(image)){image.src=animationFrames.get(image);animationFrames.delete(image);}image.style.visibility='';}
  });
});
