/* User-supplied spotlight/card page, inserted between film and birthday. */
(()=>{
 const pageURL=new URL('./birthday.html',document.currentScript.src);
 const previousGo=goVideoStage;
 const stage=document.createElement('section');stage.id='birthday-prologue';stage.setAttribute('aria-label','生日卡片');
 stage.innerHTML='<iframe title="聚光灯下的29岁生日卡片" src="about:blank"></iframe><button type="button" class="birthday-prologue-back" aria-label="返回时光胶片">←</button>';
 document.getElementById('video-birthday').before(stage);
 const frame=stage.querySelector('iframe');let active=false,run=0;
 function sync(){if(active)frame.contentWindow?.postMessage({type:'birthday-prologue-pause',paused:document.hidden||document.body.classList.contains('motion-paused')},'*');}
 function leave(){active=false;frame.src='about:blank';}
 function enter(){
  if(active)return;
  previousGo('birthday');active=true;videoStage='birthday-prologue';document.body.dataset.stage='birthday-prologue';history.replaceState(null,'','#birthday-prologue');
  document.querySelectorAll('[data-stage-link]').forEach(button=>button.classList.toggle('active',button.dataset.stageLink==='birthday'));
  const url=new URL(pageURL);url.searchParams.set('run',String(++run));frame.src=url.href;
  window.scrollTo({top:0,behavior:'instant'});
 }
 goVideoStage=function(next){
  if(next==='birthday'||next==='birthday-prologue'){enter();return;}
  if(active)leave();previousGo(next);
 };
 stage.querySelector('button').onclick=()=>goVideoStage('film');
 addEventListener('message',event=>{
  if(!active||event.source!==frame.contentWindow||(location.protocol!=='file:'&&event.origin!==location.origin))return;
  if(event.data?.type==='birthday-prologue-ready')sync();
  if(event.data?.type==='birthday-prologue-open'){leave();previousGo('birthday');document.querySelector('#video-birthday h2')?.focus({preventScroll:true});}
 });
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',sync);
 if(videoStage==='birthday'||location.hash==='#birthday-prologue')enter();
})();
