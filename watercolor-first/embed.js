// Same-origin bridge. The birthday page owns playback and audio.
document.documentElement.classList.add('embedded');
const bridgeOrigin=location.protocol==='file:'?'*':location.origin;
let readyTimer=setInterval(()=>{
 if(!window.__preview?.ready)return;clearInterval(readyTimer);
 parent.postMessage({type:'watercolor-ready'},bridgeOrigin);
},50);
addEventListener('message',event=>{
 if(event.source!==parent||(location.protocol!=='file:'&&event.origin!==location.origin))return;
 const message=event.data;if(!message||message.type!=='watercolor-control')return;
 if(message.action==='start')document.getElementById('continue-chat').click();
 if(message.action==='pause'){const state=window.__preview?.state;if(state&&state.paused!==message.paused)document.getElementById('play').click();}
});
let completeSent=false;
setInterval(()=>{if(!window.__preview?.ready||completeSent)return;if(window.__preview.state.finished){completeSent=true;parent.postMessage({type:'watercolor-complete'},bridgeOrigin);}},100);
