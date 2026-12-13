// One set of user-approved watercolor covers for both navigation surfaces.
(()=>{
 const covers=[
  ['watercolor-first/assets/original.png','八合里'],
  ['watercolor-night/assets/preview.png','半夜接我'],
  ['watercolor-room/assets/original.png','一起搬家'],
  ['story-covers/fishing.png','溪边钓鱼'],
  ['story-covers/cooking.png','周末厨房'],
  ['story-covers/aquarium.png','半夜的鱼缸']
 ];
 const drawings=[
 `<path d="M27 55h106l-12 30H39Z" fill="#c28b72"/><ellipse cx="80" cy="55" rx="53" ry="15" fill="#ead2a8"/><ellipse cx="80" cy="55" rx="42" ry="9" fill="#b77b50"/><path d="m53 53 12-3m17 7 12-4m9 0 8 2" stroke="#f4dcab" stroke-width="4"/><path d="M58 35q-10-11 0-21m22 21q-10-11 0-21m22 21q-10-11 0-21" fill="none" stroke="#c5ac8f" stroke-width="3"/><ellipse cx="32" cy="92" rx="20" ry="7" fill="#f7edda"/><path d="m20 91 8-5 10 6 5-4" fill="none" stroke="#b66f62" stroke-width="5"/><ellipse cx="132" cy="92" rx="19" ry="7" fill="#f7edda"/><path d="m122 91 4-8 5 8 7-7" fill="none" stroke="#91a383" stroke-width="5"/>`,
 `<path d="M126 12a15 15 0 1 0 14 22 13 13 0 0 1-14-22" fill="#dfc583" stroke="none"/><path d="M29 63 46 41h55l22 22 12 5v24H24V72Z" fill="#a3aaa6"/><path d="M52 47h19v18H39Zm26 0h20l17 18H78Z" fill="#d9dfd5"/><path d="M24 78h12m88-5h10" stroke="#f4dba0" stroke-width="5"/><circle cx="49" cy="92" r="11" fill="#646b69"/><circle cx="114" cy="92" r="11" fill="#646b69"/><path d="M15 113h32m18 0h32m18 0h31" stroke="#c8b89a" stroke-dasharray="10 8"/><path d="m29 21 0 7m-3-3h6m57-6v6m-3-3h6" stroke="#c0b184"/>`,
 `<path d="M22 29h99M22 43h99" stroke="#d0c3aa" stroke-width="6"/><path d="M29 22h15v6H29Zm22-9h6v15h-6Zm9 3h6v12h-6Z" fill="#a4b19a"/><path d="M24 85h101m-94 0v28m87-28v28" stroke="#b6a18a" stroke-width="4"/><rect x="54" y="51" width="48" height="30" rx="2" fill="#829493"/><path d="M59 56h38v20H59Z" fill="#c7d3c4"/><path d="M78 81v4m-10 0h20"/><path d="M35 93q-11-1-11 10v7h23v-7q0-10-12-10Z" fill="#6c7773"/><path d="M93 94q-11-1-11 10v6h23v-6q0-10-12-10Z" fill="#dfbcb4"/><path d="M36 111v9m57-9v9"/>`,
 `<path d="M9 96q37-27 68-6t74-10v37H9Z" fill="#bccfca" stroke="none"/><path d="M20 99q25-18 47-8l-8 20H20Z" fill="#bdc6a0" stroke="none"/><path d="m72 95 56-75" stroke="#94795b" stroke-width="3"/><path d="m128 20 5 74q0 10-5 7" fill="none" stroke-width="1"/><path d="M19 19v58m12-64v59m-6-39-10-7m15 21 12-9" stroke="#94a17e" stroke-width="3"/><path d="m58 107 13-1m17-8h16m11 13h18" stroke="#f4eee0"/><path d="M40 80h28l-2 26H43Z" fill="#779b91"/><path d="M44 81v-9q10-9 20 0v9" fill="none"/><path d="m48 90 7-3 7 4-7 4Z" fill="#ddd8be"/>`,
 `<path d="M51 20h57l13 20H39Z" fill="#a9b3a3"/><path d="M65 8h28v12H65Z" fill="#c2c7b6"/><path d="M19 102h123v12H19Z" fill="#dac9aa"/><path d="M34 77h77l-9 19H44Z" fill="#7e9481"/><ellipse cx="73" cy="77" rx="39" ry="12" fill="#9fb09a"/><ellipse cx="73" cy="77" rx="29" ry="7" fill="#657e6d"/><path d="m109 79 27-8" stroke="#7e9481" stroke-width="7"/><path d="m58 76 8-4 8 5-7 4Z" fill="#b88164"/><path d="m80 77 7-5 7 4-7 4Z" fill="#c69870"/><path d="M58 60q-8-8 0-16m18 16q-8-8 0-16m18 16q-8-8 0-16" fill="none" stroke="#baa98d" stroke-width="2"/>`,
 `<rect x="35" y="23" width="93" height="37" rx="2" fill="#bec6a2"/><rect x="35" y="69" width="93" height="37" rx="2" fill="#a5b28e"/><path d="M30 64h104m-104 47h104M39 112v9m85-9v9" stroke-width="4"/><path d="M57 15v-5h10v5m36 0v-5h10v5" stroke="#c4ad77" stroke-width="5"/><path d="M42 30h78m-78 46h78" stroke="#f4e7b5"/><g fill="#ddd0bd" stroke="#a59e89" stroke-width="1"><path d="M57 42q13-10 24 0-11 10-24 0l-8-5v10Z"/><path d="M91 49q10-8 18 0-8 8-18 0l-6-4v8Z"/><path d="M62 91q13-10 24 0-11 10-24 0l-8-5v10Z"/><path d="M96 84q10-8 18 0-8 8-18 0l-6-4v8Z"/></g>`
 ];
 const badgeColors=['#e8d6bc','#c6d5d7','#d5d9c9','#c7d9d3','#e3d8c6','#bccdca'];
 covers.forEach(([src,label],index)=>{
  const node=document.querySelector(`.story-node[data-story="${index}"] .node-art`);
  if(node){node.classList.add('watercolor-cover');node.innerHTML=`<svg viewBox="0 0 160 160" role="img" aria-label="${label}柔色手绘徽章"><path d="M80 5C122 3 155 32 155 78S125 154 80 155 5 125 5 81 35 7 80 5Z" fill="${badgeColors[index]}"/><g transform="translate(22 33) scale(.72)" fill="none" stroke="#938875" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${drawings[index]}</g></svg>`;}
  const film=document.querySelectorAll('.film-front')[index];
  if(film){film.classList.add('watercolor-film','unified-cover');film.innerHTML=`<img src="${src}" alt="${label}水彩封面" draggable="false"><label>${label}</label>`;}
 });
})();
