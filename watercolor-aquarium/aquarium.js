/* Layered watercolor aquarium; existing story interactions and audio are preserved. */
(()=>{
 const assets=new URL('./assets/',document.currentScript.src);
 const previous=setupStoryInteraction;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const files={base:'room-no-fish.png',boy:'boy-cutout.png',embrace:'final-hug-cutout.png',girl:'153_girl_dim_b.png',girlShadow:'web_girl_shadow.png',robotL:'robot-left.png',robotR:'robot-right.png',robotShadow:'web_robot_shadow.png'};
 const templates=['U1','U2','U3','L1','L2','L3'];
 templates.forEach(k=>files[k]='web_fish_'+k+'.png');
 const pictures={},assetStatus={};
 // Load independently: an unavailable shadow or pose must never hide the whole water layer.
 async function loadPicture(key,name){
  for(let attempt=0;attempt<3;attempt++){
   assetStatus[key]='loading';
   const image=new Image(),url=new URL(name,assets);
   if(attempt)url.searchParams.set('aquarium-retry',String(attempt));
   try{
    await new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>{image.onload=image.onerror=null;image.src='';reject(new Error('Image load timed out'));},12000);
     image.onload=()=>{clearTimeout(timer);resolve();};
     image.onerror=()=>{clearTimeout(timer);reject(new Error('Image load failed'));};
     image.src=url.href;
    });
    // onload guarantees drawable pixels; decode is a performance hint, not a global gate.
    if(image.decode)await image.decode().catch(()=>{});
    pictures[key]=image;assetStatus[key]='ready';return;
   }catch(error){
    if(attempt<2)await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)));
   }
  }
  assetStatus[key]='failed';console.warn('Aquarium artwork unavailable:',name);
 }
 const ready=Promise.allSettled(Object.entries(files).map(([key,name])=>loadPicture(key,name)));
 const fish=Array.from({length:36},(_,i)=>({tank:i<18?0:1,index:i%18,type:templates[(i*5+Math.floor(i/6))%6],phase:(i*.381966)%1,period:18+(i*7%17),bob:3+i%5,scale:.55+(i%4)*.12}));
 let active=null;
 setupStoryInteraction=function(){
  storyDialog.querySelectorAll('.wc-aquarium-stage').forEach(node=>node.remove());
  previous();
  storyDialog.classList.toggle('watercolor-aquarium-dialog',currentStory===5);
  if(currentStory!==5)return;
  const scene=document.getElementById('story-scene'),legacy=scene.querySelector('.paper-theatre');
  const art=document.createElement('div');art.className='wc-aquarium-stage';art.dataset.pose='watching';
  art.setAttribute('role','img');art.setAttribute('aria-label','夜里的双层鱼缸，男生坐在矮凳上看鱼，女生从右侧走近，从背后拥抱。');
  art.innerHTML='<img class="wc-room" src="'+new URL(files.base,assets)+'" alt="鱼缸水彩房间"><canvas aria-hidden="true"></canvas><div class="wc-boy"><img alt="" src="'+new URL(files.boy,assets)+'"></div><div class="wc-girl"><img class="wc-girl-shadow" alt="" src="'+new URL(files.girlShadow,assets)+'"><img class="wc-girl-body" alt="" src="'+new URL(files.girl,assets)+'"></div><img class="wc-embrace" alt="" src="'+new URL(files.embrace,assets)+'">';
  scene.append(art);
  const canvas=art.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:true});
  canvas.width=820;canvas.height=Math.round(820*1774/1329);
  const girlLayer=art.querySelector('.wc-girl'),boyLayer=art.querySelector('.wc-boy'),embraceLayer=art.querySelector('.wc-embrace');
  // Decode the transparent final pose before the transition starts.
  embraceLayer.decode().catch(()=>{});
  let characterAnimations=[],wasFrozen=false;
  const motionStats={drawCount:0,totalDrawMs:0,maxDrawMs:0};
  let disposed=false,frame=0,last=performance.now(),drawAt=0,time=0,hugTime=null,completed=false,loaded=false,renderedImageCount=-1;
  const state={time:0,hugTime:null,pose:'watching',fishCount:36,ready:false,paused:false};window.__aquariumPreview=state;active=state;
  const button=document.getElementById('aquarium-hug');
  button.onclick=()=>{
   if(button.disabled||!loaded)return;
   button.disabled=true;sceneInteracted=true;legacy.classList.add('aquarium-hugged');hugTime=0;art.dataset.pose='approaching';document.getElementById('story-line').textContent='';
   const duration=reduced.matches?300:2200,fadeStart=reduced.matches?0:.7,fadeEnd=reduced.matches?1:.95;
   const timing={duration,fill:'forwards'};
   // Independent composited layers keep walking smooth even while the water canvas paints.
   characterAnimations=[
    girlLayer.animate([{transform:'translate3d(0,0,0)',offset:0,easing:'cubic-bezier(.36,0,.52,1)'},{transform:'translate3d(-68.01%,0,0)',offset:.7},{transform:'translate3d(-68.01%,0,0)',offset:1}],timing),
    girlLayer.animate([{opacity:1,offset:0},{opacity:1,offset:fadeStart,easing:'ease-in-out'},{opacity:0,offset:fadeEnd},{opacity:0,offset:1}],timing),
    boyLayer.animate([{opacity:1,offset:0},{opacity:1,offset:fadeStart,easing:'ease-in-out'},{opacity:0,offset:fadeEnd},{opacity:0,offset:1}],timing),
    embraceLayer.animate([{opacity:0,offset:0},{opacity:0,offset:fadeStart,easing:'ease-in-out'},{opacity:1,offset:fadeEnd},{opacity:1,offset:1}],timing)
   ];
   if(paused())characterAnimations.forEach(a=>a.pause());
  };
  const paused=()=>storyPaused||document.hidden||document.body.classList.contains('motion-paused')||!storyDialog.open;
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  function clipTank(tank){
   ctx.beginPath();
   if(tank===0){ctx.moveTo(263,525);ctx.lineTo(762,535);ctx.lineTo(760,804);ctx.lineTo(264,828);}
   else{ctx.moveTo(313,1070);ctx.lineTo(748,1007);ctx.lineTo(748,1266);ctx.lineTo(317,1368);}
   ctx.closePath();ctx.clip();
  }

  // Long directional swims; turn only at an inset glass edge, never at a random mid-tank waypoint.
  const routes=fish.map((f,i)=>{let seed=1597+i*7919;const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;};const x=.06+random()*.88,y=.08+random()*.84;return {random,x,y,fromX:x,fromY:y,toX:x,toY:y,start:-1,duration:0,hold:0,face:i%2?1:-1,direction:i%2?1:-1,turns:0,previous:time};});
  function drawFish(f){
   const n=f.index,r=routes[f.tank*18+n],type=pictures[f.type]?f.type:(templates.find(k=>k.startsWith(f.tank===0?'U':'L')&&pictures[k])||templates.find(k=>pictures[k])),img=pictures[type];
   if(!img)return;
   const size=f.scale*(n%3===0?.86:1),w=img.width*size,h=img.height*size;
   if(r.start<0||time>=r.start+r.duration+r.hold){
    r.fromX=r.x;r.fromY=r.y;
    if(r.start>=0){r.direction=-r.direction;r.turns++;}
    // Different endpoints, depths and speeds prevent the school moving in unison.
    const direction=r.direction;
    r.toX=direction>0?.88+r.random()*.07:.05+r.random()*.07;
    if(r.start<0&&Math.abs(r.toX-r.x)<.18){r.direction=-direction;r.face=r.direction;r.toX=r.direction>0?.88+r.random()*.07:.05+r.random()*.07;}
    r.toY=Math.max(.08,Math.min(.92,r.y+(r.random()-.5)*.48));
    r.duration=Math.max(5.5,Math.abs(r.toX-r.x)/(.027+r.random()*.022));
    r.hold=.35+r.random()*.65;
    r.bend=(r.random()-.5)*.14;r.start=time;
   }
   const p=Math.max(0,Math.min(1,(time-r.start)/r.duration)),q=p*p*p*(p*(p*6-15)+10);
   r.x=r.fromX+(r.toX-r.fromX)*q;
   r.y=Math.max(.03,Math.min(.97,r.fromY+(r.toY-r.fromY)*q+Math.sin(Math.PI*q)*r.bend));
   const desired=r.toX>=r.fromX?1:-1,dt=Math.max(0,time-r.previous);r.previous=time;
   r.face+=(desired-r.face)*(1-Math.exp(-dt*3.8));
   // Rotated fin bounds stay inset from the glass on all sides.
   const insetX=w/2+h*.12+12,insetY=h/2+w*.12+12;
   const xmin=f.tank===0?277:380,xmax=742;
   const x=xmin+insetX+r.x*Math.max(0,xmax-xmin-2*insetX);
   const top=f.tank===0?552:1074-(x-313)*63/435,bottom=f.tank===0?792:1350-(x-317)*102/431;
   const y=top+insetY+r.y*Math.max(0,bottom-top-2*insetY);
   const pitch=Math.max(-.12,Math.min(.12,(r.toY-r.fromY)*.26*desired));
   ctx.save();ctx.globalAlpha=n%3===0?.72:.94;ctx.translate(x,y);ctx.rotate(pitch);
   ctx.scale(r.face*(type==='U2'?-1:1),1);ctx.drawImage(img,-w/2,-h/2,w,h);ctx.restore();
   r.screen={x,y,w,h,direction:desired,u:r.x,v:r.y,turns:r.turns};
  }
  function drawRobot(){
   const cycle=(time%24)/24,goingRight=cycle<.5;
   const p=goingRight?Math.min(1,cycle/.46):Math.max(0,1-(cycle-.5)/.46);
   const x=330+670*smooth(p),y=1585+Math.sin(p*Math.PI)*88-12*p,w=200,h=111;
   // Foreground corridor clears the union of seated, walking and final-hug silhouettes, including foot shadows.
   state.robot={x,y,goingRight,top:y-55.5,bottom:y+55.5,clearanceFromPeople:y-55.5-1484};
   if(pictures.robotShadow)ctx.drawImage(pictures.robotShadow,x-100+8,y-25+12,200,48);
   const robot=goingRight?(pictures.robotR||pictures.robotL):(pictures.robotL||pictures.robotR);
   if(robot)ctx.drawImage(robot,x-w/2,y-h/2,w,h);
  }
  function render(){
   ctx.setTransform(canvas.width/1329,0,0,canvas.height/1774,0,0);
   ctx.globalAlpha=1;ctx.clearRect(0,0,1329,1774);
   for(let tank=0;tank<2;tank++){ctx.save();clipTank(tank);fish.filter(f=>f.tank===tank).forEach(drawFish);
    // Fine bubbles travel only beside the submerged filter tube.
    for(let i=0;i<5;i++){const py=(tank?1340:828)-((time*17+i*47)%260);ctx.beginPath();ctx.ellipse(370+Math.sin(time+i)*4,py,1.6+i%2,2.4+i%2,0,0,Math.PI*2);ctx.strokeStyle='rgba(225,231,185,.32)';ctx.lineWidth=1.4;ctx.stroke();}
    ctx.restore();}
   drawRobot();
  }
  const tick=now=>{
   if(disposed)return;
   const dt=Math.min(.064,Math.max(0,(now-last)/1000));last=now;
   const frozen=paused();state.paused=frozen;
   if(frozen!==wasFrozen){art.classList.toggle('is-paused',frozen);characterAnimations.forEach(a=>frozen?a.pause():a.play());wasFrozen=frozen;}
   loaded=Boolean(pictures.boy&&pictures.girl&&pictures.embrace);state.ready=loaded;state.assetStatus={...assetStatus};
   if(!frozen){if(!reduced.matches)time+=dt;if(hugTime!==null&&characterAnimations.length)hugTime=Number(characterAnimations[0].currentTime||0)/1000;}
   if(hugTime!==null&&hugTime>=(reduced.matches?.3:2.2)&&!completed&&!frozen){completed=true;art.dataset.pose='hugged';legacy.classList.add('paper-complete');finishVideoMemory('');}
   const imageCount=Object.keys(pictures).length;
   if((!frozen&&now-drawAt>=30)||imageCount!==renderedImageCount){renderedImageCount=imageCount;art.classList.add('ready');const started=performance.now();render();const cost=performance.now()-started;motionStats.drawCount++;motionStats.totalDrawMs+=cost;motionStats.maxDrawMs=Math.max(motionStats.maxDrawMs,cost);drawAt=now;}
   state.time=time;state.hugTime=hugTime;state.pose=art.dataset.pose;state.motionStats=motionStats;state.fish=routes.map(r=>r.screen);
   frame=requestAnimationFrame(tick);
  };
  ready.then(()=>{if(disposed)return;loaded=Boolean(pictures.boy&&pictures.girl&&pictures.embrace);state.ready=loaded;state.assetStatus={...assetStatus};render();art.classList.add('ready');});
  frame=requestAnimationFrame(tick);
  const cleanup=memoryCleanup;memoryCleanup=()=>{disposed=true;cancelAnimationFrame(frame);characterAnimations.forEach(a=>a.cancel());art.remove();cleanup();if(active===state)active=null;};
 };
})();
