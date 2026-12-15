/* Standalone art-preserving study. No production code imported or changed.
BRIEF: user's own Bahéli watercolor; original 864x1152 portrait, no crop.
STOCK: original watercolor fibers and cream cutout rims preserved in texture.
PALETTE: #f3ebdd #533e32 #a34a38 #958375 #d6b590 #cbb69d #eaddc9 #89715e.
LIGHT/LENS: preserve painted ceiling lighting and original perspective; <=3% camera push.
LAYOUT/TYPES: intact original painting + transparent steam and hearts.
MOTION: rigid page entrance, camera focus, clock and response dots; no texture warp.
LIFE: steam, localized boiling rings; SOUND: user-supplied hotpot MP3, opt in.
BANNED: photo repaint, new geometry replacing artwork, detached heads, source edits.
QA: original/dynamic, interaction, pause, reduced motion, full desktop and mobile.
*/
const $=id=>document.getElementById(id),frame=$('frame'),camera=$('camera');
const canvas=$('picture'),life=$('life'),ctx=life.getContext('2d'),image=$('original');
let time=0,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,original=false,boost=-20,boyCue=-20,girlCue=-20;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let started=-1,finished=false,particles=[];
const duration=3;
function burst(x,y){if(reduced.matches)return;if(window.parent!==window){window.parent.postMessage({type:'watercolor-click',x:x/864,y:y/1152},location.protocol==='file:'?'*':location.origin);return;}for(let i=0;i<4;i++)particles.push({start:time,x:x+(i-1.5)*14,y:y+(i%3)*5,vx:(i-1.5)*5,vy:22+i%3*7,size:3.2+i%3*.55,spin:(i-1.5)*.09,color:['#b6977c','#b69c86','#c3aa8c'][i%3]});}
function progress(){return started<0?0:Math.min(1,(time-started)/duration);}
const sound=new Audio('assets/hotpot.mp3');sound.loop=true;sound.volume=.35;let audioEnabled=false;
const layered=new URLSearchParams(location.search).get('layers')==='1';
const rigged=new URLSearchParams(location.search).get('rig')==='1';
const gl=layered?null:canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});
const paint=layered?canvas.getContext('2d'):null,layerImages={};
let bodyAngles=[0,0];
function drawLayers(turn){
 paint.setTransform(canvas.width/864,0,0,canvas.height/1152,0,0);paint.clearRect(0,0,864,1152);
 if(original||usePainting){paint.drawImage(image,0,0);return;}
 paint.drawImage(layerImages.background,0,0);
 const active=started>=0&&progress()<1;
 const talk=active?Math.sin((time-started)*2.8):0;
 bodyAngles=[.002*Math.sin(time*.9)+(turn===0?.009*talk:0)+envelope(boyCue)*.009*Math.sin(time*3),-.002*Math.sin(time*.85)+(turn===1?-.009*talk:0)-envelope(girlCue)*.009*Math.sin(time*3)];
 for(const [i,name,x,y] of [[0,'boy',173,881],[1,'girl',707,889]]){paint.save();
 // Seated bodies stay anchored; articulated heads and arms move independently.
 if(!rigged){paint.translate(x,y);paint.rotate(bodyAngles[i]);paint.translate(-x,-y);paint.drawImage(layerImages[name],0,0);}
 else{
  paint.drawImage(layerImages[name+'Body'],0,0);
  const cue=envelope(i===0?boyCue:girlCue),speaking=turn===i?1:0;
  const beat=Math.sin(time*3.2+i*.7),strength=Math.max(cue,speaking);
  const hx=i===0?236:621,hy=i===0?603:636;
  paint.save();paint.translate(hx,hy);paint.rotate((i===0?1:-1)*(.004*Math.sin(time*1.2)+strength*.012*beat));paint.translate(-hx,-hy);paint.drawImage(layerImages[name+'Head'],0,0);paint.restore();
  if(i===0){const ax=188,ay=744;
   paint.save();paint.translate(ax,ay);paint.rotate(-strength*.027*(.5+.5*beat));paint.translate(-ax,-ay);paint.drawImage(layerImages[name+'Arm'],0,0);paint.restore();
  }
 }
 paint.restore();}
 if(rigged){
  // Keep the folded hands, cuffs and forearm in one intact foreground patch.
  // The moving long-hair layer must not cross or reveal this contact area.
  paint.save();paint.beginPath();paint.moveTo(553,697);paint.lineTo(595,697);paint.lineTo(656,735);paint.lineTo(663,783);paint.lineTo(620,802);paint.lineTo(590,772);paint.lineTo(553,741);paint.closePath();paint.clip();paint.drawImage(image,0,0);paint.restore();
 }
 // All tabletop, dishes and pedestal stay in their original fixed foreground.
 paint.save();paint.beginPath();paint.moveTo(207,817);paint.lineTo(303,743);paint.lineTo(568,743);paint.lineTo(649,817);paint.lineTo(649,845);paint.lineTo(535,845);paint.lineTo(535,1093);paint.lineTo(338,1093);paint.lineTo(336,845);paint.lineTo(207,845);paint.closePath();paint.clip();paint.drawImage(image,0,0);paint.restore();
}
let program,loc={};
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
function init(){
 if(gl){
 program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=(a+1.)*.5;gl_Position=vec4(a,0.,1.);}'));
 // Preserve every original pixel. Head-region warps also bend nearby wall
 // lines and stretch faces, so no local deformation is used in this study.
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D tex;
 void main(){gl_FragColor=texture2D(tex,vec2(v.x,1.-v.y));}`));
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 frame.classList.add('ready');
 }
 if(layered){frame.classList.add('ready');document.querySelector('.note p').textContent=rigged?'关节分层试验：两人轻微点头回应，男生小幅抬手；女生手臂与衣袖保留完整原画。座面、桌面与食材固定。':'分层试验：背景与桌面固定，两个人物独立轻微倾身回应。保留原画细节，暂不演示人物离座或大幅手部动作。';}
 resize();new ResizeObserver(resize).observe(frame);window.__preview={ready:true,seek(t){time=t;draw();},get state(){return {time,paused,original,audioEnabled,webgl:!!gl,progress:progress(),finished,particles:particles.length,textureWarp:false,layered,bodyAngles};}};requestAnimationFrame(loop);updatePlay();
}
function resize(){const w=Math.min(1296,Math.round(frame.clientWidth*Math.min(devicePixelRatio,2)));for(const c of [canvas,life]){c.width=w;c.height=Math.round(w*4/3);}if(gl)gl.viewport(0,0,canvas.width,canvas.height);draw();}
function envelope(cue){const age=time-cue;return age>=0&&age<2.8?Math.sin(age/2.8*Math.PI):0;}
function draw(){
 const p=progress(),active=started>=0&&p<1;
 const turn=active?Math.floor((time-started)/1.35)%2:-1;
 if(gl&&program)gl.drawArrays(gl.TRIANGLES,0,6);
 if(layered)drawLayers(turn);
 // Rotate the entire illustrated page rigidly, as the original paper scene
 // stands up on a hinge. The illustration itself is never bent or stretched.
 const entry=Math.min(1,time/1.4),ease=1-Math.pow(1-entry,3);
 const angle=82*(1-ease)-Math.sin(entry*Math.PI*2)*3*(1-entry);
 frame.style.transform=original||reduced.matches?'none':`perspective(2200px) rotateX(${angle}deg) rotateY(${4*(1-ease)}deg)`;
 frame.style.opacity=original||reduced.matches?'1':String(Math.min(1,.25+entry*3));
 $('progress').style.width=`${p*100}%`;
 if(started>=0&&!finished&&p>=1){finished=true;$('story').textContent='聊了很久，饭没怎么吃。';$('continue-chat').textContent='✓ 这一幕看完了';$('phase').textContent='已收好';$('status').textContent='可以点人物和火锅，或从头再看。';burst(430,680);}
 
 const w=life.width,h=life.height;ctx.clearRect(0,0,w,h);camera.style.transform=original?'none':`scale(${1+.008*(.5-.5*Math.cos(time*.35))+(active?.02*Math.sin(p*Math.PI):0)})`;
 if(original)return;ctx.save();ctx.scale(w/864,h/1152);
 const extra=Math.max(envelope(boost),active?.8:0);
 // Wisps are confined to the space above the pot, away from faces and hands.
 for(let i=0;i<10;i++){const f=(time*(.20+i*.007)+i/10)%1;const x=390+(i%4)*22+Math.sin(time*1.4+i)*14;const y=692-f*200;const opacity=Math.sin(f*Math.PI)*(.19+extra*.15);ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-20,y-16,x+24,y-37,x+6,y-62);ctx.bezierCurveTo(x-14,y-80,x+10,y-93,x-3,y-110);ctx.strokeStyle=`rgba(255,248,228,${opacity})`;ctx.lineWidth=9+f*9;ctx.lineCap='round';ctx.shadowColor='#fff2d9';ctx.shadowBlur=5;ctx.stroke();}
 ctx.shadowBlur=0;ctx.save();ctx.beginPath();ctx.ellipse(427,710,76,15,0,0,Math.PI*2);ctx.clip();
 for(let i=0;i<22;i++){const f=(time*(.7+i*.011)+i*.149)%1;const x=365+(i*37%126),y=702+(i*11%17);ctx.beginPath();ctx.ellipse(x,y,1+f*7,.5+f*2.3,0,0,Math.PI*2);ctx.strokeStyle=`rgba(255,235,185,${(1-f)*(.5+extra*.3)})`;ctx.lineWidth=1.4;ctx.stroke();}ctx.restore();
 drawClock(active,p);
 if(active||envelope(boyCue)>.1||envelope(girlCue)>.1){const speaker=active?turn:envelope(boyCue)>envelope(girlCue)?0:1;drawResponse(speaker);}
 particles=particles.filter(p=>time-p.start<2.5);for(const p of particles){const age=time-p.start;if(age<0)continue;ctx.save();ctx.translate(p.x+p.vx*age+Math.sin(age*2+p.x)*2,p.y-p.vy*age);ctx.rotate(p.spin+Math.sin(age*2)*.05);const fade=Math.min(1,age*5,(2.5-age)*1.5);ctx.globalAlpha=fade*.5;ctx.scale(p.size,p.size);ctx.fillStyle=p.color;ctx.beginPath();ctx.moveTo(.02,.82);ctx.bezierCurveTo(-1.65,-.28,-1.05,-1.55,-.04,-.61);ctx.bezierCurveTo(.93,-1.56,1.63,-.25,.02,.82);ctx.fill();ctx.globalAlpha=fade*.26;ctx.strokeStyle='#977e63';ctx.lineWidth=.09;ctx.stroke();ctx.globalAlpha=fade*.10;ctx.fillStyle='#f1e4ce';for(let j=0;j<5;j++){ctx.beginPath();ctx.ellipse(-.55+j*.23,-.39+(j%2)*.18,.16,.09,.3,0,Math.PI*2);ctx.fill();}ctx.restore();}
 ctx.restore();
}
function drawClock(active,p){ctx.save();ctx.translate(213,214);ctx.shadowColor='#76523b35';ctx.shadowBlur=6;ctx.fillStyle='#f5e6cc';ctx.strokeStyle='#a98d6b';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,49,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
 for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*Math.PI/6);ctx.beginPath();ctx.moveTo(0,-38);ctx.lineTo(0,-33);ctx.lineWidth=2;ctx.stroke();ctx.restore();}
 for(const [length,angle,width] of [[23,-.7+p*4.2,4],[34,.8+p*Math.PI*12,2.5]]){ctx.save();ctx.rotate(angle);ctx.strokeStyle='#765541';ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,5);ctx.lineTo(0,-length);ctx.stroke();ctx.restore();}ctx.fillStyle='#a34a38';ctx.beginPath();ctx.arc(0,0,4,0,Math.PI*2);ctx.fill();
 if(active){ctx.strokeStyle='#ba725b';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,57,time*2,time*2+Math.PI*1.2);ctx.stroke();}ctx.restore();}
function drawResponse(who){ctx.save();ctx.translate(who===0?405:479,who===0?398:444);ctx.translate(0,Math.sin(time*3)*3);ctx.fillStyle='#f6ebd7';ctx.strokeStyle='#b89978';ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-37,-22,74,42,18);else ctx.rect(-37,-22,74,42);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(who===0?-28:28,15);ctx.lineTo(who===0?-41:41,30);ctx.lineTo(who===0?-10:10,19);ctx.fill();for(let i=0;i<3;i++){ctx.fillStyle='#a37759';ctx.beginPath();ctx.arc(-17+i*17,-1+Math.sin(time*7-i)*3,3.5,0,Math.PI*2);ctx.fill();}ctx.restore();}
function loop(now){if(last&&!paused&&!original&&!document.hidden)time+=Math.min((now-last)/1000,.25);last=now;draw();requestAnimationFrame(loop);}
function updatePlay(){$('play').textContent=paused?'▶ 播放画面':'Ⅱ 暂停画面';$('play').setAttribute('aria-pressed',String(paused));if(paused||original||document.hidden)sound.pause();else if(audioEnabled)sound.play().catch(()=>{$('status').textContent='请再次点击开启火锅声。';});}
$('play').onclick=()=>{paused=!paused;updatePlay();};
$('compare').onclick=()=>{original=!original;$('compare').textContent=original?'返回动态预览':'查看原画';$('compare').setAttribute('aria-pressed',String(original));$('status').textContent=original?'原画对照：完整展示，不裁切。':'点一下火锅，或点人物看看交谈动作。';updatePlay();draw();};
$('replay').onclick=()=>{time=0;boost=boyCue=girlCue=-20;started=-1;finished=false;particles=[];paused=reduced.matches;original=false;$('story').textContent='两个人坐下来。';$('continue-chat').disabled=false;$('continue-chat').innerHTML='时间过去了 <span aria-hidden="true">→</span>';$('phase').textContent='点一次，播放这一段日常';$('status').textContent='点击「时间过去了」；也可以点人物和火锅。';$('compare').textContent='查看原画';$('compare').setAttribute('aria-pressed','false');updatePlay();draw();};
$('continue-chat').onclick=()=>{if(started>=0)return;original=false;$('compare').textContent='查看原画';$('compare').setAttribute('aria-pressed','false');started=time;paused=reduced.matches;$('continue-chat').disabled=true;$('continue-chat').textContent='两个人在聊…';$('phase').textContent='交谈中 · 时钟快转';$('status').textContent='时钟在走，桌上的菜还没怎么动。';if(reduced.matches)time+=duration;else burst(430,720);updatePlay();draw();};
$('pot').onclick=()=>{if(original)return;paused=reduced.matches;boost=time;burst(430,692);updatePlay();$('status').textContent='热汤翻滚。';};
for(const who of ['boy','girl'])$(who).onclick=()=>{if(original)return;paused=reduced.matches;if(who==='boy')boyCue=time;else girlCue=time;burst(who==='boy'?295:585,670);updatePlay();$('status').textContent=who==='boy'?'你接着说，我听着。':'我接着说，你听着。';};
$('sound').onclick=async()=>{audioEnabled=!audioEnabled;$('sound').setAttribute('aria-pressed',String(audioEnabled));$('sound').textContent=audioEnabled?'♫ 关闭火锅声':'♫ 开启火锅声';if(!audioEnabled)sound.pause();else if(!paused&&!original){try{await sound.play();}catch{$('status').textContent='声音暂未播放，请再次点击。';}}};
document.addEventListener('visibilitychange',updatePlay);document.addEventListener('keydown',e=>{if(e.code==='Space'&&e.target===document.body){e.preventDefault();$('play').click();}});
let usePainting=false;
async function loadArt(img,file){
 for(let attempt=0;attempt<2;attempt++){
  if(attempt||img!==image)img.src='assets/'+file+(attempt?'?retry=1':'');
  let timer;
  try{
   await Promise.race([img.decode(),new Promise((_,reject)=>{timer=setTimeout(reject,4500);})]);
   return img;
  }catch{if(img.complete&&img.naturalWidth)return img;}
  finally{clearTimeout(timer);}
 }
 return null;
}
async function prepare(){
 const files=layered?{background:'background-edgefill.png'}:{};
 if(layered&&rigged){
  for(const name of ['boy','girl'])for(const part of ['Head','Body'])files[name+part]=name+'-'+part.toLowerCase()+'.png';
  files.boyArm='boy-arm.png';
 }else if(layered){files.boy='boy-cutout.png';files.girl='girl-cutout.png';}
 const [base,...layers]=await Promise.all([loadArt(image,'original.png'),...Object.entries(files).map(async([key,file])=>layerImages[key]=await loadArt(new Image(),file))]);
 if(!base)return;
 usePainting=layers.some(img=>!img);
 init();
}
prepare();
