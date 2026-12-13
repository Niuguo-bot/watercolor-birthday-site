/* Isolated preview only. Production index and story scripts remain unchanged. */
(()=>{
 const couple=document.querySelector('.tree-paper-couple');if(!couple)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),ease='cubic-bezier(0.77,0,0.175,1)',out='cubic-bezier(0.23,1,0.32,1)';
 couple.removeAttribute('role');couple.removeAttribute('aria-label');
 const buttons=[...couple.querySelectorAll('img')].map((image,i)=>{const button=document.createElement('button');button.type='button';button.className='doll-motion-trigger';button.setAttribute('aria-label',i?'点一下小咪，向大咪靠近':'点一下大咪，回应小咪');image.before(button);button.append(image);return button});
 const particles=document.createElement('div');particles.className='doll-paper-particles';particles.setAttribute('aria-hidden','true');couple.append(particles);
 const active=new Set();let entered=false,entryPending=false,openTimer=null;
 couple.style.visibility='hidden';
 function animate(el,frames,options){const animation=el.animate(frames,options);active.add(animation);animation.finished.catch(()=>{}).finally(()=>active.delete(animation));return animation}
 function clear(){for(const animation of active)animation.cancel();active.clear();particles.replaceChildren()}
 function stopped(){return document.hidden||document.body.classList.contains('motion-paused')||document.body.dataset.stage!=='map'||!!document.querySelector('dialog[open]')}
 function sync(){active.forEach(a=>{if(stopped())a.pause();else a.play()})}
 function paperBits(kind='heart'){
  if(reduce.matches)return;
  const palette=['#cda0a0','#d4b795','#c2a7ad'];
  for(let i=0;i<(kind==='star'?1:3);i++){
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 20 20');
   svg.innerHTML=kind==='star'?'<path d="M10 1l2.4 6.1L19 8l-5 4.4 1.4 6.6L10 15.5 4.6 19 6 12.4 1 8l6.6-.9Z" fill="#dbc18f" stroke="#b59a73" stroke-width=".8"/><path d="M10 4l1 4-3 1" fill="none" stroke="#f6e7c9" stroke-width=".7"/>':`<path d="M10 17C7 14 1.8 11 2 6.7C2 2.8 7 2 10 6C13 2 18 2.8 18 6.7C18.2 11 13 14 10 17Z" fill="${palette[i]}" stroke="#ac8380" stroke-width=".7"/><path d="M5 6l1-.8m-2 3l1-.5m7 3l2-1" stroke="#f7e7d6" stroke-width=".6"/>`;
   particles.append(svg);const x=(i-1)*12,tilt=i%2?9:-11;
   const a=animate(svg,[{opacity:0,transform:`translate(${x}px,4px) rotate(${tilt}deg)`},{opacity:.85,offset:.22,transform:`translate(${x}px,-3px) rotate(${tilt}deg)`},{opacity:0,transform:`translate(${x+(i-1)*4}px,-25px) rotate(${tilt+8}deg)`}],{duration:1100,delay:i*110,easing:out,fill:'both'});a.finished.then(()=>svg.remove()).catch(()=>{});
  }
 }
 function enter(){
  clear();entered=true;couple.style.visibility='visible';buttons.forEach((button,i)=>{animate(button,reduce.matches?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'rotateX(-65deg)'},{opacity:1,offset:.72,transform:'rotateX(3deg)'},{opacity:1,transform:'rotateX(0deg)'}],{duration:650,delay:i*65,easing:out,fill:'both'})});
 }
 function respond(who=0,kind='heart'){
  clear();entered=true;couple.style.visibility='visible';
  buttons.forEach((button,i)=>{const inward=i===0?1:-1;animate(button,reduce.matches?[{opacity:.8},{opacity:1}]:[{transform:'translateX(0) rotate(0deg)'},{transform:`translateX(${inward*3}px) rotate(${inward*2.5}deg)`,offset:.4},{transform:`translateX(${inward*2}px) rotate(${inward*1.8}deg)`,offset:.68},{transform:'translateX(0) rotate(0deg)'}],{duration:1000,delay:i===who?0:110,easing:ease,fill:'both'})});paperBits(kind);
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>respond(i)));
 const toolbar=document.createElement('aside');toolbar.className='doll-preview-toolbar';toolbar.setAttribute('aria-label','纸偶动效预览控制');toolbar.innerHTML='<span>独立预览 · 点击纸偶试试</span><button data-demo="entry">重播入场</button><button data-demo="reply">互相回应</button><button data-demo="open">打开挂饰</button><button data-demo="collect">收好故事</button>';document.body.append(toolbar);
 toolbar.addEventListener('click',e=>{const kind=e.target.dataset.demo;if(kind==='entry')enter();if(kind==='reply')respond(0);if(kind==='open')openStory(0);if(kind==='collect')respond(1,'star')});
 function openStory(index){clearTimeout(openTimer);if(reduce.matches){originalShow(index);return}respond(0);openTimer=setTimeout(()=>originalShow(index),250)}
 const originalShow=showStory;showStory=index=>openStory(index);
 document.getElementById('collect-memory').addEventListener('click',()=>{if(memoryComplete)setTimeout(()=>respond(1,'star'),460)});
 // Tree progress provides the existing scene's entrance timing; do not add a loop.
 addEventListener('message',event=>{if(event.source!==document.getElementById('particle-christmas-tree')?.contentWindow)return;if(event.data?.type==='birthday-tree-progress'&&event.data.seconds>=5.4&&!entered&&!entryPending){entryPending=true;enter()}});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-stage','class']});
 new MutationObserver(sync).observe(storyDialog,{attributes:true,attributeFilter:['open']});document.addEventListener('visibilitychange',sync);
 window.dollMotionPreview={enter,respond,openStory,get animations(){return [...active]}};
})();
