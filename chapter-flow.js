(()=>{
 // Map connects directly to the existing birthday prologue.
 const film=document.getElementById('video-film');film.remove();
 setFilmPosition=()=>{};
 document.querySelectorAll('[data-stage-link="film"]').forEach(el=>el.remove());
 const previousGo=goVideoStage;
 goVideoStage=function(stage){previousGo(stage==='film'?'map':stage)};
 const old=document.getElementById('open-film');
 if(old){const button=old.cloneNode(true);delete button.dataset.feedbackBound;old.replaceWith(button);button.textContent='去过生日 ♡';button.addEventListener('click',()=>goVideoStage('birthday'));}
 const back=document.querySelector('.birthday-prologue-back');if(back){back.setAttribute('aria-label','返回恋爱地图');back.onclick=()=>goVideoStage('map');}
 if(location.hash==='#film'||location.hash==='#map'||!location.hash)goVideoStage('map');
})();
