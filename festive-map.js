/* The six memories stay undisclosed until a Christmas ornament is opened. */
(()=>{
 const ornaments=['bells','snowman','deer','gingerbread','stocking','mittens'];
 document.querySelectorAll('#story-nodes>.story-node').forEach((node,index)=>{
  const id=`wc-keepsake-${index}`,art=node.querySelector('.node-art');
  art.classList.add('christmas-keepsake');
  art.innerHTML=`<img class="reference-paper-ornament" src="assets/reference-paper-ornaments/${index===4?'collection-stocking-clean':ornaments[index]}.png" alt="" draggable="false">`;
  node.querySelector('strong').hidden=true;node.querySelector('.node-number')?.setAttribute('aria-hidden','true');
  node.setAttribute('aria-label',`打开第${index+1}枚圣诞挂饰里的故事`);
  node.setAttribute('title','');
 });
 document.querySelector('#stories-title').textContent='挂在树上的小秘密';
 document.querySelector('.story-map .map-label').textContent='拆一枚挂饰';
 document.querySelector('#next-station').textContent='拆一枚挂饰 ↗';
 const oldUpdate=updateStoryStamps;
 updateStoryStamps=function(){oldUpdate();
  const count=collectedMemories.size;
  document.querySelector('#collection-title').textContent=count===6?'六枚小秘密，都收好了。':'';
  document.querySelector('#collection-title').hidden=count!==6;
  document.querySelectorAll('[data-collection]').forEach((chip,index)=>{if(collectedMemories.has(index)){chip.textContent=stationNames[index]}else{const image=document.createElement('img');image.className='collection-ornament-icon';image.src='assets/reference-paper-ornaments/'+(index===4?'collection-stocking-clean':ornaments[index])+'.png';image.alt='';image.draggable=false;chip.replaceChildren(image)}chip.setAttribute('aria-label',collectedMemories.has(index)?`已收好${stationNames[index]}`:`第${index+1}枚挂饰，尚未收好`);});
 };
 updateStoryStamps();
 // Keep the draggable couple beside the tree's gifts, clear of the ornaments.
 const oldPlace=placeTraveler;
 placeTraveler=function(index){oldPlace(index);if(!travelerDrag){traveler.style.left='calc(50% - 23px)';traveler.style.top='86%';}};
 if(videoStage==='map')placeTraveler(travelerStation);
})();

/* Supplied canvas tree; preserve the existing six story buttons above it. */
(()=>{
 const map=document.querySelector('.story-map');if(!map)return;
 map.classList.add('particle-tree-map');
 const couple=document.createElement('div');couple.className='tree-paper-couple';couple.setAttribute('role','img');couple.setAttribute('aria-label','圣诞树下的大咪和小咪，男生比女生高约25厘米');
 couple.innerHTML='<img class="tree-paper-boy" src="assets/tree-paper-couple/boy.png" alt="" draggable="false"><img class="tree-paper-girl" src="assets/tree-paper-couple/girl.png" alt="" draggable="false">';map.append(couple);
 const frame=document.createElement('iframe');frame.id='particle-christmas-tree';frame.className='particle-christmas-tree';frame.title='奶油白与浅雾蓝水彩圣诞树';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;map.prepend(frame);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');let loaded=false,ready=false;
 const positions=[[324,370],[421,475],[255,573],[473,664],[207,771],[465,841]];
 // Smaller reference illustrations are purely decorative and do not receive input.
 const smallPieces=[['bow',409,378,35,9],['pinecone',375,548,30,12],['candy',326,695,28,-12],['gift',362,870,33,10]];
 const decor=document.createElement('div');decor.className='tree-paper-details';decor.setAttribute('aria-hidden','true');decor.inert=true;
 for(const [name,x,y,size,angle] of smallPieces){const image=document.createElement('img');image.src='assets/reference-paper-ornaments/small-'+name+'.png';image.alt='';image.draggable=false;image.style.setProperty('--detail-angle',angle+'deg');decor.append(image)}map.append(decor);

 function layout(){const w=map.clientWidth,h=map.clientHeight;if(!w||!h)return;const s=Math.min(w/560,h/1000),ox=w/2-360*s,oy=(h-1000*s)/2-110*s;
  [...decor.children].forEach((image,i)=>{const [,x,y,size]=smallPieces[i];image.style.left=ox+x*s+'px';image.style.top=oy+y*s+'px';image.style.width=size*s+'px'});
  map.querySelectorAll('.story-node').forEach((node,i)=>{node.style.setProperty('--particle-x',ox+positions[i][0]*s+'px');node.style.setProperty('--particle-y',oy+positions[i][1]*s+'px')});
 }
 function sync(){const visible=document.body.dataset.stage==='map'&&!document.hidden;
  if(visible&&!loaded){loaded=true;frame.src='assets/particle-christmas-tree.html'}
  if(ready)frame.contentWindow.postMessage({type:'birthday-tree-state',active:visible&&!document.querySelector('dialog[open]')&&!document.body.classList.contains('motion-paused'),still:reduce.matches},'*');layout();
 }
 const ornaments=[...map.querySelectorAll('.story-node')];
 function revealOrnaments(seconds){
  [...decor.children].forEach((image,index)=>{const p=Math.max(0,Math.min(1,(seconds-5.35-index*.04)/.25));image.style.opacity=p*p*(3-2*p)});
  ornaments.forEach((node,index)=>{const p=Math.max(0,Math.min(1,(seconds-5.4-index*.045)/.25)),opacity=p*p*(3-2*p);node.style.setProperty('--tree-ornament-opacity',opacity.toFixed(3));node.inert=p<1;node.tabIndex=p<1?-1:0;if(p<1)node.setAttribute('aria-hidden','true');else node.removeAttribute('aria-hidden')});
 }
 revealOrnaments(0);
 addEventListener('message',e=>{if(e.source!==frame.contentWindow)return;if(e.data?.type==='birthday-tree-ready'){ready=true;sync()}else if(e.data?.type==='birthday-tree-progress'&&Number.isFinite(e.data.seconds)){revealOrnaments(e.data.seconds)}});
 new ResizeObserver(layout).observe(map);
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-stage','class']});
 const dialog=document.querySelector('#story-dialog');if(dialog)new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
 window.particleTreeMap={sync,layout};sync();
})();
