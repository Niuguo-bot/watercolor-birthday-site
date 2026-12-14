(()=>{
 const map=document.getElementById('our-stories'),frame=document.createElement('iframe'),bar=document.createElement('div'),count=document.createElement('span');
 frame.title='后座上的日常 · 旋转纸城';frame.id='paper-city';bar.id='city-progress';count.setAttribute('role','status');
 bar.append(count,document.getElementById('open-film'));map.append(frame,bar);
 let loaded=false,ready=false;
 function sync(){
  const visible=videoStage==='map'&&!document.hidden;
  if(visible&&!loaded){loaded=true;frame.src='paper-city-v14/index.html'}
  count.textContent='已收好 '+collectedMemories.size+' / 6';
  if(ready)frame.contentWindow.postMessage({type:'city-state',active:visible&&!storyDialog.open&&!document.body.classList.contains('motion-paused'),done:[...collectedMemories]},'*');
 }
 addEventListener('message',e=>{
  if(e.source!==frame.contentWindow)return;
  if(e.data?.type==='city-ready'){ready=true;sync();return}
  const i=e.data?.index;
  if(e.data?.type==='city-open'&&Number.isInteger(i)&&i>=0&&i<6&&videoStage==='map'&&!storyDialog.open){showStory(i);sync()}
 });
 const watch=new MutationObserver(sync);watch.observe(document.body,{attributes:true,attributeFilter:['data-stage','class']});watch.observe(storyDialog,{attributes:true,attributeFilter:['open']});document.addEventListener('visibilitychange',sync);sync();
})();