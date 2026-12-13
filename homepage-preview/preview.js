(() => {
 const couple=document.querySelector('.intro-paper-couple');
 couple.classList.add('reference-couple');
 couple.innerHTML=`<button class="reference-doll reference-boy" aria-label="大咪，生日快乐"><img src="homepage-preview/boy.png" alt="大咪：保留真人头像的水彩纸偶" draggable="false"></button><button class="reference-doll reference-girl" aria-label="小咪向你挥手"><img src="homepage-preview/girl.png" alt="小咪：保留原图衣着与挥手姿势的水彩纸偶" draggable="false"></button><span>大咪 & 小咪</span>`;
 const homeCrown=document.createElement('span');
 homeCrown.className='homepage-boy-crown';
 homeCrown.setAttribute('role','img');homeCrown.setAttribute('aria-label','大咪的生日小皇冠');
 homeCrown.innerHTML='<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M10 18 25 30 40 8 55 30 70 18 63 48Q40 55 17 48Z" fill="#e6c57b" stroke="#a88551" stroke-width="2" stroke-linejoin="round"/><path d="m15 23 11 12L40 14 54 35 65 23" fill="none" stroke="#fff2ce" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 43Q40 49 62 43L61 50Q40 56 19 50Z" fill="#d4aa62" stroke="#a88551" stroke-width="1.5"/><path d="m40 29 5 6-5 6-5-6Z" fill="#c48d8b" stroke="#fff0d2" stroke-width="1.3"/><circle cx="10" cy="16" r="3" fill="#f1d99e" stroke="#a88551"/><circle cx="40" cy="7" r="3" fill="#f1d99e" stroke="#a88551"/><circle cx="70" cy="16" r="3" fill="#f1d99e" stroke="#a88551"/></svg>';
 couple.querySelector('.reference-boy').append(homeCrown);
 couple.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
  if(document.body.classList.contains('motion-paused')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  button.getAnimations().forEach(animation=>animation.cancel());
  button.animate([{transform:'rotate(0)'},{transform:'translateY(-5px) rotate(-2deg)'},{transform:'rotate(1deg)'},{transform:'rotate(0)'}],{duration:650,easing:'ease-out'});
 }));
 // Only the celebration page and the draggable map token use these replacements.
 // Story characters, film frames and scene artwork keep their existing assets.
 document.querySelectorAll('#birthday-workspace>.birthday-side-portrait').forEach(portrait=>{
  const girl=portrait.classList.contains('girl');
  portrait.src=`homepage-preview/${girl?'girl':'boy'}.png`;
  portrait.alt=girl?'小咪的水彩纸偶':'大咪的水彩纸偶';
  portrait.draggable=false;
 });
 document.querySelector('#map-traveler').classList.add('reference-traveler');
 document.querySelector('#map-traveler').innerHTML='<img class="transparent-couple" src="homepage-preview/couple-transparent.png" alt="大咪和小咪的双人纸偶" draggable="false">';
 document.querySelector('#birthday-workspace').classList.add('reference-celebration');
 const crown=document.createElement('span');
 crown.className='birthday-boy-crown';
 crown.setAttribute('role','img');crown.setAttribute('aria-label','大咪的生日小皇冠');
 crown.innerHTML='<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M10 18 25 30 40 8 55 30 70 18 63 48Q40 55 17 48Z" fill="#e6c57b" stroke="#a88551" stroke-width="2" stroke-linejoin="round"/><path d="m15 23 11 12L40 14 54 35 65 23" fill="none" stroke="#fff2ce" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 43Q40 49 62 43L61 50Q40 56 19 50Z" fill="#d4aa62" stroke="#a88551" stroke-width="1.5"/><path d="m40 29 5 6-5 6-5-6Z" fill="#c48d8b" stroke="#fff0d2" stroke-width="1.3"/><circle cx="10" cy="16" r="3" fill="#f1d99e" stroke="#a88551"/><circle cx="40" cy="7" r="3" fill="#f1d99e" stroke="#a88551"/><circle cx="70" cy="16" r="3" fill="#f1d99e" stroke="#a88551"/></svg>';
 document.querySelector('#birthday-workspace').append(crown);
})();
