/* Only primary action buttons carry a paper doll, visibly outside their right edge. */
(()=>{
 function decorate(){
  document.querySelectorAll('.button').forEach(button=>{
   if(!button.matches('button,a')||!button.textContent.trim())return;
   if(!button.classList.contains('has-paper-doll')){
    const style=getComputedStyle(button);
    button.style.setProperty('--paper-button-margin',style.marginRight==='auto'?'0px':style.marginRight);
    if(style.position==='static')button.style.position='relative';
    button.classList.add('has-paper-doll');
   }
   if(!button.querySelector(':scope > .button-paper-doll')){
    const doll=document.createElement('img');doll.className='button-paper-doll';doll.src='assets/girl-rabbit-cursor/sticker.png';doll.alt='';doll.setAttribute('aria-hidden','true');doll.draggable=false;button.append(doll);
   }
  });
 }
 const observer=new MutationObserver(decorate);decorate();observer.observe(document.body,{childList:true,subtree:true,characterData:true});
})();
