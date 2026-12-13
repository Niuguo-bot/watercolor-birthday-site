(()=>{
 const root=document;
 const map=root.querySelector('.story-map');
 const nodes=()=>[...root.querySelectorAll('#story-nodes .story-node')];
 const route=map?.querySelector('.story-route');
 const svgNS='http://www.w3.org/2000/svg';
 let lightLayer, lightWire, lightLength=0, lightTime=0, lastLightFrame=0;
 const reducedLights=matchMedia('(prefers-reduced-motion:reduce)');
 function moveLights(now){
  const delta=lastLightFrame?Math.min(64,now-lastLightFrame):0;lastLightFrame=now;
  if(lightLayer&&map.getClientRects().length&&!document.hidden){
   if(!document.body.classList.contains('motion-paused')&&!reducedLights.matches&&!document.querySelector('dialog[open]'))lightTime+=delta;
   [...lightLayer.children].forEach((glow,index)=>{
    const progress=(lightTime/32000+index/3+.1)%1,p=lightWire.getPointAtLength(progress*lightLength);
    glow.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
    glow.style.opacity=String(.6+Math.sin(progress*Math.PI)*.25);
   });
  }
  requestAnimationFrame(moveLights);
 }
 function drawLights(){
  const wire=route.querySelector('.route-base');if(!wire)return;
  if(!lightLayer){
   const defs=document.createElementNS(svgNS,'defs');
   defs.innerHTML='<filter id="wc-map-light-halo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2"/></filter><filter id="wc-map-pencil" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="9" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .65 .3" result="paper"/><feComposite in="SourceGraphic" in2="paper" operator="in"/></filter><linearGradient id="wc-map-light-colors" x1="0" y1="0" x2="0.3" y2="1"><stop stop-color="#b69b76"/><stop offset=".28" stop-color="#bc9697"/><stop offset=".55" stop-color="#98a99d"/><stop offset=".78" stop-color="#b6a083"/><stop offset="1" stop-color="#9da9b5"/></linearGradient>';
   route.prepend(defs);
   lightLayer=document.createElementNS(svgNS,'g');lightLayer.classList.add('route-lights');lightLayer.setAttribute('aria-hidden','true');route.append(lightLayer);
  }
  lightWire=wire;lightLength=wire.getTotalLength();
  if(lightLayer.childElementCount)return;
  const fragment=document.createDocumentFragment(),colors=['#e7c182','#d4abb6','#a9c5b9'];
  for(let i=0;i<3;i++){
   const p=wire.getPointAtLength(lightLength*(i/3+.1)),bulb=document.createElementNS(svgNS,'g');
   bulb.classList.add('route-bulb');bulb.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
   bulb.style.setProperty('--bulb-color',colors[i]);
   for(const [name,r] of [['tail',22],['halo',12],['core',2.8]]){const circle=document.createElementNS(svgNS,'circle');circle.setAttribute('r',r);circle.classList.add(`route-bulb-${name}`);bulb.append(circle);}
   fragment.append(bulb);
  }
  lightLayer.replaceChildren(fragment);
  requestAnimationFrame(moveLights);
 }
 let raf=0;
 let treeDecor;
 function drawTreeDecor(w,h){
  if(!treeDecor){treeDecor=document.createElementNS(svgNS,'g');treeDecor.classList.add('wc-tree-decor');route.prepend(treeDecor);}
  const p=(x,y)=>`${(w*x).toFixed(1)} ${(h*y).toFixed(1)}`;
  const star=(cx,cy,r)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;return `${cx+Math.cos(a)*rr},${cy+Math.sin(a)*rr}`}).join(' ');
  let art=`<g class="wc-tree-pencil"><path class="wc-tree-outline" d="M ${p(.49,.105)} C ${p(.43,.14)} ${p(.33,.23)} ${p(.32,.28)} Q ${p(.34,.29)} ${p(.39,.27)} C ${p(.28,.36)} ${p(.24,.42)} ${p(.23,.46)} Q ${p(.26,.47)} ${p(.31,.45)} C ${p(.21,.54)} ${p(.15,.63)} ${p(.13,.67)} Q ${p(.17,.68)} ${p(.22,.66)} C ${p(.14,.75)} ${p(.1,.79)} ${p(.085,.825)} Q ${p(.28,.85)} ${p(.5,.835)} Q ${p(.74,.857)} ${p(.92,.825)} C ${p(.89,.77)} ${p(.83,.71)} ${p(.78,.66)} Q ${p(.83,.68)} ${p(.87,.67)} C ${p(.83,.59)} ${p(.77,.52)} ${p(.69,.45)} Q ${p(.74,.47)} ${p(.78,.46)} C ${p(.73,.38)} ${p(.66,.32)} ${p(.61,.27)} Q ${p(.65,.29)} ${p(.68,.28)} C ${p(.62,.2)} ${p(.55,.13)} ${p(.51,.105)}"/><path class="wc-tree-trunk" d="M ${p(.47,.84)} L ${p(.463,.895)} M ${p(.49,.843)} L ${p(.487,.9)} M ${p(.515,.843)} L ${p(.52,.897)} M ${p(.535,.84)} L ${p(.543,.9)} M ${p(.32,.906)} Q ${p(.5,.894)} ${p(.7,.908)}"/></g>`;
  art+=`<g class="wc-tree-top" transform="translate(${w*.5} ${h*.083})"><polygon points="${star(0,0,22)}" fill="#ebce87" stroke="#b89b62" stroke-width="1.3"/><polygon points="${star(0,0,15)}" fill="#f5dda0" opacity=".75"/><path d="M-29 -8l-5 -2M28 -7l5 -3M-19 -28l-3 -4M17 -28l2 -4" stroke="#d6bc82" stroke-width="1.2"/></g>`;
  const ornaments=[[.55,.19,'#be8e87'],[.47,.33,'#cfb578'],[.57,.42,'#9aafb5'],[.41,.54,'#c393a2'],[.58,.64,'#d0b578'],[.4,.76,'#92aa99'],[.6,.81,'#bf8b83']];
  for(const [x,y,color] of ornaments){const cx=w*x,cy=h*y;art+=`<g class="wc-tree-bauble" transform="translate(${cx} ${cy})"><path d="M0 -15v8" stroke="#a38c6e" stroke-width=".8"/><rect x="-2" y="-8" width="4" height="3" rx="1" fill="#b79d74"/><circle cy="1" r="6" fill="${color}" opacity=".85"/><path d="M-3 -1q1 -3 3 -2" fill="none" stroke="#fff5da" stroke-width="1.4" opacity=".75"/></g>`;}
  for(const [x,y] of [[.59,.27],[.37,.4],[.65,.51],[.3,.62],[.52,.72]]){art+=`<g transform="translate(${w*x} ${h*y})" class="wc-tree-bow"><path d="M0 0C-17 -13 -17 8 0 0C17 -13 17 8 0 0M-1 1l-5 9M1 1l5 8" fill="#cda5a0" stroke="#ac7e77" stroke-width="1"/><circle r="2" fill="#b98c82"/></g>`;}
  for(const [x,y] of [[.25,.24],[.77,.34],[.13,.5],[.9,.59],[.095,.75],[.91,.77]]){const cx=w*x,cy=h*y;art+=`<path d="M${cx-3} ${cy}h6M${cx} ${cy-4}v8" stroke="#c7b17c" stroke-width="1.2" opacity=".65"/>`;}
  art+=`<g class="wc-tree-pencil" transform="translate(${w*.29} ${h*.895}) rotate(-6)"><rect x="-20" y="-18" width="39" height="30" rx="3" fill="#b9c9bc" stroke="#829c8b" stroke-width="1.2"/><path d="M-22 -16h43M0 -17v29M0 -17q-19 -17 -13 -18q13 -3 13 18q4 -21 14 -15q4 7 -14 15" stroke="#f4e3bd" stroke-width="3"/></g><g class="wc-tree-pencil" transform="translate(${w*.715} ${h*.899}) rotate(6)"><rect x="-23" y="-24" width="46" height="36" rx="3" fill="#d6b0a4" stroke="#b58f86" stroke-width="1.2"/><path d="M-25 -21h50M-2 -23v35M-2 -24q-16 -19 -18 -8q2 9 18 8q11 -23 18 -12q2 9 -18 12" stroke="#f6e2b6" stroke-width="3"/></g>`;
  // Layered needle strokes and irregular scalloped boughs follow the user's
  // colored-pencil reference. The foliage is painted behind the story ribbon.
  let foliage='<g class="wc-tree-foliage">';
  const tiers=[[.108,.32,.19],[.22,.45,.27],[.35,.59,.35],[.48,.72,.42],[.61,.84,.475]];
  const greens=['#dce6b6','#d1e2b8','#c7dfb5','#c0dab2','#b9d4ac'];
  let seed=73;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  tiers.forEach(([top,bottom,spread],tier)=>{
   const cx=w*.5,yt=h*top,yb=h*bottom,sw=w*spread;
   const edge=[];
   for(let j=0;j<=12;j++){const x=cx-sw+2*sw*j/12,y=yb-(j%2?11:0)-Math.sin(j/12*Math.PI)*10;edge.push(`${j?'L':'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);}
   foliage+=`<path d="M ${cx} ${yt} Q ${cx-sw*.42} ${yt+(yb-yt)*.48} ${cx-sw} ${yb} ${edge.join(' ')} Q ${cx+sw*.45} ${yt+(yb-yt)*.5} ${cx} ${yt}Z" style="fill:${greens[tier]}" opacity=".68" stroke="#99b27e" stroke-width="1.5"/>`;
   for(let k=0;k<65;k++){
    const t=.12+rnd()*.85,side=rnd()<.5?-1:1,reach=(.13+rnd()*.87)*sw*t;
    const sx=cx+side*reach*.6,sy=yt+(yb-yt)*t-12;
    const ex=cx+side*reach,ey=Math.min(yb-2,sy+18+rnd()*37);
    const palette=['#f3e5ac','#d7e6ad','#fbefc2','#b8d39d','#9ebe8c','#a9ca9b'];
    foliage+=`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)}Q${((sx+ex)/2).toFixed(1)} ${(ey-8).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${palette[k%palette.length]}" stroke-width="${(1+rnd()*2.4).toFixed(1)}" opacity="${(.22+rnd()*.3).toFixed(2)}"/>`;
   }
  });
  foliage+='</g>';
  // Add detailed ornaments between the larger, functional story keepsakes.
  let extras='';
  for(const [x,y,color] of ornaments){const cx=w*x,cy=h*y;extras+=`<g class="wc-tree-rich-bauble" transform="translate(${cx} ${cy})"><path d="M0 -21v12" stroke="#e3d3a4" stroke-width="1"/><rect x="-3" y="-10" width="6" height="4" rx="1" fill="#d7bd80"/><ellipse cy="3" rx="10" ry="11" fill="${color}" stroke="#f1dfbd" stroke-width="1.1"/><path d="M-8 2q8 5 16 0M-6 8q6 3 12 0" stroke="#f4e5c8" stroke-width="1.3" opacity=".8"/><ellipse cx="-3" cy="-2" rx="2" ry="3" fill="#fff6df" opacity=".8"/></g>`;}
  for(const [x,y,tilt] of [[.55,.24,-16],[.31,.56,18],[.67,.7,-12]]){extras+=`<g class="wc-tree-candy" transform="translate(${w*x} ${h*y}) rotate(${tilt})"><path d="M-5 15V-7a6 6 0 0 1 12 0v3" stroke="#f5e7cd" stroke-width="7"/><path d="M-8 10l6 -3M-8 1l6 -3M-7 -8l6 2M1 -15l-1 6M6 -10l-5 3" stroke="#bd8078" stroke-width="2.5"/></g>`;}
  for(let i=0;i<22;i++){const yy=.2+rnd()*.61,spread=(yy-.1)*.56,xx=.5+(rnd()-.5)*2*spread;extras+=`<circle cx="${w*xx}" cy="${h*yy}" r="${2+rnd()*1.8}" fill="${['#e9d59a','#d4a1a5','#c4d0aa'][i%3]}" opacity=".85"/>`;}
  treeDecor.innerHTML=foliage+art+extras;
 }
 function drawRoute(){
  raf=0;if(!map||!route)return;
  const mapRect=map.getBoundingClientRect(), points=nodes().map(node=>{const r=node.querySelector('.node-art').getBoundingClientRect();return [r.left+r.width/2-mapRect.left,r.top+r.height/2-mapRect.top]});
  if(points.length<2||!mapRect.width)return;
  const [a,b,c,d,e,f]=points,w=mapRect.width,h=mapRect.height;
  const point=(x,y)=>`${x.toFixed(1)} ${y.toFixed(1)}`;
  // Widening pencil loops form a Christmas tree; all six badges sit on it.
  const path=[`M ${point(w*.5,h*.112)}`,
   `C ${point(w*.66,h*.175)} ${point(w*.29,h*.175)} ${point(...a)}`,
   `C ${point(w*.79,h*.26)} ${point(w*.28,h*.3)} ${point(...b)}`,
   `C ${point(w*.84,h*.365)} ${point(w*.17,h*.39)} ${point(...c)}`,
   `C ${point(w*.93,h*.49)} ${point(w*.15,h*.52)} ${point(...d)}`,
   `C ${point(w*.99,h*.61)} ${point(w*.07,h*.625)} ${point(...e)}`,
   `C ${point(w*.02,h*.735)} ${point(w*.93,h*.72)} ${point(...f)}`,
   `C ${point(w*.96,h*.825)} ${point(w*.25,h*.85)} ${point(w*.1,h*.819)}`].join(' ');
  route.setAttribute('viewBox',`0 0 ${Math.max(1,mapRect.width)} ${Math.max(1,mapRect.height)}`);
  route.querySelectorAll('.route-base,.route-progress').forEach(pathNode=>pathNode.setAttribute('d',path));
  drawTreeDecor(w,h);
  drawLights();
  if(typeof videoStage!=='undefined'&&videoStage==='map'&&!travelerDrag)placeTraveler(travelerStation);
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(drawRoute)}
 if(map){new ResizeObserver(schedule).observe(map);new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-stage']});window.addEventListener('resize',schedule,{passive:true});schedule()}
 nodes().forEach(node=>{node.querySelector('small')?.remove();node.setAttribute('aria-label',`打开${node.querySelector('strong').textContent}的故事`);});
 const mapLabel=map?.querySelector('.map-label');if(mapLabel)mapLabel.textContent='顺着线，逛逛我们的日常';
 const types=['heart','ribbon','star'];let lastType='',lastBurst=-1000,lastMotion='';
 function palette(target){const scene=target?.closest?.('[data-story]')?.dataset.story??(storyDialog.open?String(currentStory):document.body.dataset.stage);return scene==='1'?['#b9c6c3','#d3b47d','#c98e91']:scene==='3'?['#9aafa2','#d0b67e','#c58f82']:scene==='5'?['#b4b9a6','#c596ad','#99aeb1']:['#bb7f78','#d0af68','#9eafa5']}
 function burst(x,y,target){
  if(document.body.classList.contains('motion-paused')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const now=performance.now();if(now-lastBurst<120)return;lastBurst=now;
  const parent=document.querySelector('dialog[open]')||root.body;
  const host=parent.querySelector(':scope > .wc-click-effects')||(()=>{const layer=document.createElement('div');layer.className='wc-click-effects';layer.setAttribute('aria-hidden','true');parent.append(layer);return layer})();
  if(parent!==root.body){const rect=parent.getBoundingClientRect();x-=rect.left;y=y-rect.top+parent.scrollTop;}
  const colors=palette(target);let type=types[Math.floor(Math.random()*types.length)];if(type===lastType)type=types[(types.indexOf(type)+1+Math.floor(Math.random()*2))%types.length];lastType=type;
  const choices=['peek','hop','sway'].filter(motion=>motion!==lastMotion);lastMotion=choices[Math.floor(Math.random()*choices.length)];
  const sticker=document.createElement('i');sticker.className=`wc-user-sticker wc-user-sticker-${lastMotion}`;
  const size=innerWidth<700?64:76;
  sticker.style.left=`${Math.max(3,Math.min(parent.clientWidth-size-3,x-size*.4))}px`;
  sticker.style.top=`${Math.max(parent===root.body?3:parent.scrollTop+3,y-size*.85)}px`;
  const picture=document.createElement('img');picture.src='assets/girl-rabbit-cursor/sticker.png';picture.alt='';picture.draggable=false;sticker.append(picture);host.append(sticker);sticker.addEventListener('animationend',()=>sticker.remove(),{once:true});
  const count=type==='ribbon'?7:5;
  for(let index=0;index<count;index++){
   const particle=document.createElement('i');particle.className=`wc-${type}`;particle.textContent=type==='heart'?'♡':'';particle.style.left=`${x}px`;particle.style.top=`${y}px`;
   particle.style.setProperty('--wc-effect',colors[index%colors.length]);particle.style.setProperty('--x',`${(Math.random()-.5)*120}px`);particle.style.setProperty('--y',`${-20-Math.random()*85}px`);particle.style.setProperty('--r',`${(Math.random()-.5)*120}deg`);particle.style.animationDelay=`${Math.random()*90}ms`;
   host.append(particle);particle.addEventListener('animationend',()=>particle.remove(),{once:true});
  }
  while(host.childElementCount>75)host.firstElementChild.remove();
 }
 function effectForEvent(event){const target=event.target.closest?.('.portrait,.reference-doll,.birthday-side-portrait,.story-node,.story-scene,.story-paper button,.gift-card,#blow,#story-actions button,[data-stage-link],#open-film,#birthday-to-gifts,#film-to-birthday');if(!target)return;if(target.matches('input,textarea'))return;const r=target.getBoundingClientRect();burst(event.clientX||r.left+r.width/2,event.clientY||r.top+r.height/2,target)}
 // Run after the scene opener so effects belong to the active dialog layer.
 root.addEventListener('click',effectForEvent);
 window.addEventListener('message',event=>{if(event.data?.type!=='watercolor-click')return;const frame=document.querySelector('.watercolor-frame');if(!frame||event.source!==frame.contentWindow||(location.protocol!=='file:'&&event.origin!==location.origin))return;const r=frame.getBoundingClientRect();burst(r.left+r.width*event.data.x,r.top+r.height*event.data.y,document.querySelector('.story-scene'))});
 paperCelebration=(x=innerWidth/2,y=innerHeight*.45)=>burst(x,y,document.querySelector('.story-scene'));celebrate=()=>{const r=document.querySelector('.portrait')?.getBoundingClientRect();burst(r?r.left+r.width/2:innerWidth/2,r?r.top+r.height/2:innerHeight*.45)};
 const stickerPreload=new Image();stickerPreload.src='assets/girl-rabbit-cursor/sticker.png';
 window.watercolorPolish={redrawRoute:drawRoute,burst,get clickState(){return {type:lastType,motion:lastMotion}}};
})();
