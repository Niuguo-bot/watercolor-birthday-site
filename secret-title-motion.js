
(()=>{
 const stage=document.querySelector('#secret-opening');
 if(!stage)return;
 const heading=stage.querySelector('.secret-heading'),boy=heading.querySelector('.secret-question-boy'),bubble=heading.querySelector('h2'),controls=stage.querySelector('.secret-controls'),ask=stage.querySelector('#secret-ask');
 bubble.textContent='小咪鬼鬼祟祟';
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let animations=[],run=0,active=false;
 function cancel(){animations.forEach(a=>a.cancel());animations=[];controls.classList.remove('title-motion-awaiting');controls.inert=false;}
 async function play(){
  const id=++run;cancel();
  if(document.body.dataset.stage!=='secret')return;
  active=true;controls.classList.add('title-motion-awaiting');controls.inert=true;
  await boy.decode().catch(()=>{});
  if(id!==run)return;
  heading.style.translate='0px';
  const range=document.createRange();range.selectNodeContents(bubble);
  const textRect=range.getBoundingClientRect(),boyRect=boy.getBoundingClientRect(),stageRect=stage.getBoundingClientRect();
  const groupCenter=(Math.min(boyRect.left,textRect.left)+Math.max(boyRect.right,textRect.right))/2;
  heading.style.translate=(stageRect.left+stageRect.width/2-groupCenter)+'px';
  const distance=bubble.getBoundingClientRect().right-boy.getBoundingClientRect().right;
  const options={duration:1800,delay:250,easing:'linear',fill:'both'};
  // Constant horizontal speed, with a shallow weight shift on each step.
  const walk=Array.from({length:57},(_,i)=>{const progress=i/56,step=progress*Math.PI*12;return {offset:progress,transform:'translate('+distance*(1-progress)+'px,'+(-Math.abs(Math.sin(step))*1.2)+'px) rotate('+(-4+Math.sin(step)*2)+'deg)'};});
  if(reduce.matches){
   animations=[bubble.animate([{opacity:0},{opacity:1}],{duration:200,fill:'both'})];
  }else{
   animations=[boy.animate(walk,options),bubble.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)'}],options)];
  }
  await Promise.all(animations.map(a=>a.finished.catch(()=>{})));
  if(id!==run)return;
  controls.classList.remove('title-motion-awaiting');controls.inert=false;
  window.secretTitleMotion.finished=true;
 }
 const sync=()=>{const showing=document.body.dataset.stage==='secret';if(showing&&!active)play();else if(!showing){active=false;run++;cancel();}};
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-stage']});
 new MutationObserver(()=>{const paused=document.body.classList.contains('motion-paused');animations.forEach(a=>paused?a.pause():a.play());}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.secretTitleMotion={finished:false,replay:play,get animations(){return animations;}};
 sync();
})();






