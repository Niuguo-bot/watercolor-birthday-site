(function(root){
 const palette={ink:'#65574f',skin:'#edc3a4',skinLight:'#ffe0c2',skinShade:'#d29f81',hair:'#39302b',hairLight:'#54443a',paper:'#f9f5ec',paperShade:'#d9d2c6',pants:'#c3b39a',pantsShade:'#a8967e'};
 const path=(shape,fill,extra='')=>`<path d="${shape}" fill="${fill}" ${extra}/>`;
 const line=(shape,color=palette.ink,width=1.5)=>path(shape,'none',`stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`);
 const toyFill=fill=>fill===palette.skin?'url(#doll-skin)':fill===palette.paper?'url(#doll-knit)':fill===palette.pants?'url(#doll-khaki)':fill==='#c4d1cf'?'url(#doll-denim)':fill==='#a5b6a5'?'url(#doll-apron)':fill;
 const outline=(shape,fill)=>path(shape,toyFill(fill),`stroke="${palette.ink}" stroke-width="2.7" stroke-linejoin="round"`);
 const ellipse=(x,y,rx,ry,fill,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
 const placement=(x,y,width,height)=>`translate(${x} ${y}) scale(${width/120} ${height/140})`;
 let portraitPhotos={boy:'assets/389ba96b2b3ec9a7.webp',girl:'assets/b26fbb2852899291.webp'};
 function hairBack(){return '';}
 function head(kind,x,y,width,height,direction='front'){
  return `<g class="character-head" transform="${placement(x,y,width,height)}">${path('M49 119L48 143Q61 151 75 141L73 119Z',palette.skin)}${path('M49 120Q61 133 73 121L74 128Q61 140 49 130Z',palette.skinShade)}<image class="character-real-head" href="${portraitPhotos[kind]}" x="0" y="0" width="120" height="140" preserveAspectRatio="xMidYMid meet"/></g>`;
 }
 function shoes(side=false){
  return side?`${outline('M170 307L190 309L202 317Q204 325 196 327L168 325Z','#f5eddb')}${outline('M198 309L215 311L229 319Q233 326 224 329L196 327Z','#f7f1e4')}${line('M172 322l25 2m3 0l25 2','#bdad91',2)}`:`${outline('M82 304L103 304L106 316Q105 324 96 324H77Q70 321 75 313Z','#f7f1e4')}${outline('M131 305L151 305L162 316Q165 324 156 325H132Q126 322 128 315Z','#f7f1e4')}${line('M76 319h25m31 1h26','#b6a78c',2)}${line('M83 311l11 1m43 0l10 1','#d1c3aa',2)}`;
 }
 function frontBody(kind,pose){
  const girl=kind==='girl';
  const legs=`${outline('M85 220Q117 215 150 222L152 258L152 302Q151 311 143 312H132Q126 311 125 303L118 263L109 303Q107 311 100 312H88Q81 311 81 303L83 258Z',girl?'#c4d1cf':palette.pants)}${path('M132 234Q141 236 145 233L147 302Q142 307 136 304L129 263Z',girl?'#a2b6b4':palette.pantsShade)}${line('M93 238q4 8 11 8m28-8q-1 8 10 8m-25-17v29',girl?'#8fa5a1':'#99866f',1.7)}${outline('M82 296L107 298L106 309Q95 314 81 309Z',girl?'#d6e2de':'#d5c7af')}${outline('M129 298L152 297L153 309Q141 314 129 310Z',girl?'#d6e2de':'#d5c7af')}`;
  let arms;
  if(pose==='cook')arms=`${outline('M80 159Q65 160 64 181L61 205Q60 219 79 229L94 233L100 218L80 208L88 177Z',palette.paper)}${outline('M153 160Q167 159 172 180L177 204Q181 219 162 230L146 234L139 220L159 208L148 177Z',palette.paper)}${outline('M91 219Q103 217 108 225Q111 233 103 237Q96 240 90 232Z',palette.skin)}${outline('M147 221Q136 220 131 228Q129 237 138 239L149 233Z',palette.skin)}${line('M79 220l10-9m65 11l-10-10','#b5b0a3',2)}`;
  else if(pose==='talk')arms=`${outline('M78 160Q65 160 64 177L59 211Q57 223 70 226Q80 229 83 216L92 177Z',palette.paper)}${outline('M62 220Q55 234 63 240Q74 246 78 231L77 222Z',palette.skin)}<g class="character-hand">${outline('M152 159Q162 159 171 179L180 195L193 185L202 198L180 216Q170 221 163 210L143 180Z',palette.paper)}${outline('M194 186Q193 176 199 175Q204 176 204 182Q217 174 220 180Q222 186 203 200Z',palette.skin)}${line('M191 190l9 11','#b5b0a3',2)}</g>`;
  else arms=`${outline('M62 215Q54 229 60 239Q66 247 74 239L80 221Z',palette.skin)}${outline('M158 220Q158 236 167 240Q177 244 180 232L174 216Z',palette.skin)}`;
  const shirt=pose==='stand'||pose==='birthday'?'M84 146Q96 140 104 144Q118 151 132 144Q143 140 153 147Q165 151 170 169L181 209Q184 221 173 224L161 225Q154 223 153 214L147 190L151 221Q154 236 139 237H96Q81 237 82 224L86 190L80 215Q79 225 69 225L59 222Q52 220 55 208L66 170Q71 151 84 146Z':'M84 146Q96 140 104 144Q118 152 132 144Q145 140 153 149Q159 154 155 168L146 186L151 220Q153 235 139 237H95Q81 237 82 223L87 186L78 167Q73 154 84 146Z';
  const apron='';
  return `${legs}${shoes()}${arms}${outline(shirt,palette.paper)}${path('M142 182Q143 204 146 223Q146 230 139 230H132Q138 206 135 186Z',palette.paperShade)}${line('M99 145q17 18 34 0','#b7ad9c',4)}${line('M100 145q17 12 32 0','#fffdf5',2)}${outline('M83 222Q117 227 151 222L151 230Q117 237 83 230Z','#e6e0d4')}${line('M90 228h54','#fffdf5',1.6)}${pose==='stand'?`${line('M59 212l18 5m84 0l16-5','#c3b9a9',3)}${line('M76 165q-5 5-7 17m81-25q7 2 10 11','#ffffff',3)}`:''}${girl?'':`${outline('M130 177Q140 173 147 177L146 194Q136 199 130 193Z','#e8e0d0')}${line('M134 180h8','#9cad9f',2)}`}${apron}`;
 }
 function frontArt(kind,pose){
  return `${hairBack(kind,60,13,116,132)}${frontBody(kind,pose)}${head(kind,60,13,116,132)}`;
 }
 function sideBody(kind){
  const girl=kind==='girl';
  return `${outline('M124 232L187 246Q201 249 203 264L211 307Q210 319 194 318L184 312L173 278L122 263Q108 258 112 244Z',girl?'#a2b6b4':palette.pantsShade)}${outline('M114 235L164 251Q179 256 182 271L190 306Q191 318 175 319L165 312L155 282L112 269Q98 263 103 248Z',girl?'#c4d1cf':palette.pants)}${shoes(true)}${line('M127 249l40 18l10 34',girl?'#8fa5a1':'#a08c6f',2)}${line('M168 304l19-3m6 5l16-3','#e9e1d0',4)}${sideShirt()}<g class="character-hand">${outline('M145 183Q155 177 164 190L178 207L198 200L204 216L181 227Q171 233 162 224L140 204Z',palette.paper)}${outline('M198 200Q210 194 215 201Q220 208 209 215L204 218Z',palette.skin)}${line('M193 203l7 15','#c3b9a9',3)}${line('M153 187l19 24','#fffdf6',3)}</g>`;
 }
 function sideShirt(){
  return `${outline('M107 170Q120 161 137 167Q150 170 153 189L162 225Q168 238 155 244L135 252Q116 253 105 239Q100 233 102 220L100 192Q99 179 107 170Z',palette.paper)}${path('M143 190Q147 209 156 230Q159 236 151 240L140 243Q144 218 134 196Z',palette.paperShade)}${outline('M106 229Q121 246 139 242L158 235L163 242L137 253Q116 253 105 240Z','#e6e0d4')}${line('M115 171q11-3 21 5','#b9ae9e',4)}${line('M109 182q-2 10 0 20','#fffdf6',3)}`;
 }
 function sideArt(kind,direction){
  return `<g ${direction==='left'?'transform="translate(280 0) scale(-1 1)"':''}>${hairBack(kind,80,48,102,123)}${sideBody(kind)}${head(kind,80,48,102,123,'right')}</g>`;
 }
 function fishingArt(){
  const outfit=`${outline('M111 232Q131 226 150 234L165 305Q169 317 156 320L145 316L128 267L122 309Q120 318 109 318L101 313L105 250Z',palette.pants)}${path('M140 241L151 240L161 309L149 312Z',palette.pantsShade)}${outline('M101 309L121 311L134 320Q137 327 128 329H101Z',palette.paper)}${outline('M146 310L165 312L183 322Q185 329 176 330L145 328Z',palette.paper)}${line('M105 325l24 1m21 0l27 1','#b8a68a',3)}${outline('M108 185Q117 180 125 192L137 214L196 203L201 217L138 234Q127 238 121 228L103 207Z',palette.paper)}${sideShirt()}${outline('M145 183Q156 178 165 191L178 208L200 201L207 216L180 230Q171 233 162 224L141 204Z',palette.paper)}${outline('M199 202Q210 195 215 202Q220 210 210 217L205 219Z',palette.skin)}${line('M193 205l8 15','#c3b9a9',3)}${line('M153 189l19 23','#fffdf6',3)}`;
  const fishingClothes=outfit.replaceAll('url(#doll-knit)','#bdc1c8').replaceAll('url(#doll-khaki)','#424955').replaceAll(palette.paperShade,'#9da4af').replaceAll(palette.pantsShade,'#333d49').replaceAll('#e6e0d4','#afb5be').replaceAll('#fffdf6','#dce0e3').replaceAll('#c3b9a9','#9da5af').replaceAll('#b9ae9e','#9ba4ae');
  const pattern=line('M112 184l8 7m-5 11l10 4m7-27l8 8m-3 20l7 5m8-17l6 8m-40 21l12 3','#cbd0d5',3)+line('M126 176L129 224','#8b96a2',1.5);
  return fishingClothes+pattern+head('boy',80,48,102,123,'right');
 }
 function hugArt(){
  const girl=`${outline('M217 222Q236 216 258 222L278 306Q282 319 268 320L258 315L240 260L242 308Q244 320 232 320L222 316L216 244Z','#c4d1cf')}${path('M247 230L256 227L273 313L263 314Z','#a2b6b4')}${line('M229 244l1 64m26-64l14 64','#8fa5a1',1.8)}${outline('M225 312L242 312L249 321Q250 328 241 329H220Z',palette.paper)}${outline('M259 313L277 313L287 322Q289 329 280 329H258Z',palette.paper)}${outline('M210 161Q226 150 242 158Q252 162 255 179L263 209Q268 230 253 235L222 237Q209 237 208 222L201 188Q196 173 210 161Z',palette.paper)}${path('M246 174L259 208L258 226L247 228L239 187Z',palette.paperShade)}${line('M216 230l41-4','#c4b9a8',4)}${head('girl',185,37,106,121)}`;
  const arms=`${outline('M220 169Q230 162 235 174Q240 186 223 199Q201 218 162 218Q153 218 153 208Q152 199 163 199Q190 199 206 186Z',palette.paper)}${path('M227 186Q209 213 165 215L164 210Q207 204 220 181Z',palette.paperShade)}${outline('M208 157Q220 152 223 162Q225 171 212 184Q201 194 177 197L172 181L195 172Z',palette.paper)}${outline('M157 201L145 199Q136 199 135 206Q136 213 146 214L158 214Z',palette.skin)}${outline('M174 182L163 179Q155 180 154 186Q156 193 172 194Z',palette.skin)}${line('M161 202v12m14-31l4 12','#c4b9a8',2)}${line('M219 172q-9 15-25 21','#fffdf6',3)}${line('M150 203l-8 1m27-18l-8-1','#c89578',1.1)}`;
  return `<g class="hug-girl-body" transform="translate(240 329) scale(.94) translate(-240 -329)">${girl}</g>${figure('boy','sit-left',sideArt('boy','left'))}<g class="hug-girl-arms" transform="translate(240 329) scale(.94) translate(-240 -329)">${arms}</g>`;
 }
 function wrapBase(art,width,height,pose){
  return `<svg class="illustrated-character character-${pose}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true"><defs><linearGradient id="doll-knit" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#fffdf7"/><stop offset=".48" stop-color="#f4f0e7"/><stop offset="1" stop-color="#d2c9b9"/></linearGradient><linearGradient id="doll-skin" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#ffe1c0"/><stop offset=".55" stop-color="#ecc1a0"/><stop offset="1" stop-color="#d09d7d"/></linearGradient><linearGradient id="doll-khaki" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="#d7c9b0"/><stop offset=".5" stop-color="#c1b095"/><stop offset="1" stop-color="#a59279"/></linearGradient><linearGradient id="doll-denim" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#dce6e1"/><stop offset=".5" stop-color="#c0d1cf"/><stop offset="1" stop-color="#9aafad"/></linearGradient><linearGradient id="doll-apron" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c1ceb7"/><stop offset="1" stop-color="#879f8b"/></linearGradient></defs><g class="character-puppet" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`;
 }
 let characterSerial=0;
 function wrap(...args){
  const prefix=`doll-${++characterSerial}-`;
  const paperFilter='<filter id="doll-print" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".16 .65" numOctaves="2" seed="12" stitchTiles="stitch" result="tooth"/><feColorMatrix in="tooth" type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".10" intercept=".90"/><feFuncG type="linear" slope=".10" intercept=".90"/><feFuncB type="linear" slope=".10" intercept=".90"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/><feComposite in2="SourceGraphic" operator="in"/></filter>';
  return wrapBase(...args).replace('<defs>',`<defs>${paperFilter}`).replaceAll('<path ', '<path filter="url(#doll-print)" ').replaceAll('id="doll-',`id="${prefix}`).replaceAll('url(#doll-',`url(#${prefix}`);
 }
 function figure(kind,pose,art){
  const seated=pose.startsWith('sit');
  const pivot=seated?'140 250':'118 325';
  const scale=kind==='girl'?'.86': '1.045 1';
  return `<g class="character-figure" data-height-scale="${kind==='girl'?'0.86':'1'}" transform="translate(${pivot}) scale(${scale}) translate(${pivot.split(' ').map(value=>-Number(value)).join(' ')})">${art}</g>`;
 }
 function svg(kind,pose='stand'){
  if(pose==='fish-right')return wrap(figure(kind,pose,fishingArt()),280,360,pose);
  if(pose==='sit-left'||pose==='sit-right')return wrap(figure(kind,pose,sideArt(kind,pose.slice(4))),280,360,pose);
  if(pose==='sit')return wrap(figure(kind,pose,sideArt(kind,'right')),280,360,pose);
  const shadow='<ellipse cx="124" cy="329" rx="44" ry="6" fill="#7d5636" opacity=".14"/>';
  return wrap(shadow+figure(kind,pose,frontArt(kind,pose==='birthday'?'stand':pose)),240,340,pose);
 }
 function portrait(kind,birthday=false){
  const crown=birthday?`${outline('M47 25L42 5L54 16L62 0L70 16L82 5L78 25Z','#c39a4a')}${line('M48 22h29','#fae1a0',2)}`:'';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 166" width="140" height="166">${hairBack(kind,10,24,120,140)}${head(kind,10,24,120,140)}${crown}</svg>`;
 }
 root.paperCharacterArt={svg,portrait,hug:()=>wrap(hugArt(),400,360,'hug'),setPhotos:photos=>{portraitPhotos=photos;}};
 if(typeof module!=='undefined')module.exports=root.paperCharacterArt;
})(typeof globalThis!=='undefined'?globalThis:window);
