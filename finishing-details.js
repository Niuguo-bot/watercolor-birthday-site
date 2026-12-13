const conciseStoryCopy=[
 '聊了很久，饭没怎么吃。',
 '每次你开车来接我，我都很期待。',
 '一起看《大明王朝1566》。',
 '没等多久，又提起来看。',
 '我做饭，你在旁边。',
 '半夜，只有鱼缸灯亮着。你坐在矮凳上看鱼，我从背后抱住你。'
];
stories.forEach((story,index)=>{story.copy=conciseStoryCopy[index];story.captions=['','','',''];});
document.querySelectorAll('.film-back').forEach(back=>{back.querySelector('span').textContent='';});
const briefText={
 'film-status':'',
 'next-station':'下一站 →',
 'open-film':'看胶片',
 'film-to-birthday':'去过生日 →',
 'birthday-to-gifts':'拆礼物 →',
 'stories-title':'我们的日常',
 'gift-hint':'',
 'birthday-progress':'插好蜡烛，点亮三颗星。',
 'star-message':'',
 'birthday-title':'大咪，生日快乐！'
};
for(const [identifier,value]of Object.entries(briefText)){const element=document.getElementById(identifier);if(element)element.textContent=value;}
document.querySelectorAll('.hero-copy>.intro,.hero-copy>.hand-note,.scrap-caption,.story-heading>.eyebrow,.story-heading>p:not(.eyebrow),.story-heading>.handwritten,.paper-subtitle,.stage-nav-hint,.gift-footnote,.section-intro,.end-note,.ribbon-surprise>p,.replica-hint').forEach(element=>{if(!element.closest('#story-actions'))element.hidden=true;});
document.querySelector('.opening-card h2').textContent='大咪，生日快乐。';
document.querySelector('.opening-card p').textContent='点击开始播放。';
document.querySelector('.film-canister span').innerHTML='OUR<br><b>FILM</b>';
document.querySelector('#video-film h2').textContent='日常胶片';
document.querySelector('.film-instructions').textContent='向左拖动；点击翻面。';
const birthdayLetter=document.querySelector('#birthday-letter');
birthdayLetter.querySelector('h2').textContent='写给你。';
birthdayLetter.querySelectorAll('p').forEach(paragraph=>paragraph.remove());
const letterCopy=[
 '我是个占有欲很强的人',
 '我无数次难过，我们相见恨晚',
 '我常常害怕自己在恋爱中迷失',
 '后来想明白了',
 '这种迷醉，是奢侈品',
 '也许我并没有把你当作全世界',
 '但你是我幸福的中心',
 '我的船停靠在你的岸',
 '你的藤蔓长在我的荒原'
];
letterCopy.forEach(line=>{const paragraph=document.createElement('p');paragraph.textContent=line;birthdayLetter.insertBefore(paragraph,birthdayLetter.querySelector('#birthday-to-gifts'));});
document.querySelector('#collection-copy').hidden=true;
document.querySelector('.story-heading').insertAdjacentHTML('beforeend','<img class="bubu-map-decoration" src="assets/bubu-couple.webp" alt="一二与布布一起过生日的小装饰">');
document.querySelector('#video-birthday>.video-tag').insertAdjacentHTML('afterend','<img class="bubu-birthday-decoration" src="assets/bubu-crown.webp" alt="布布戴皇冠捧生日蛋糕的小装饰">');
const conciseSetupStoryInteraction=setupStoryInteraction;
setupStoryInteraction=function(){
 conciseSetupStoryInteraction();
 const hint=document.querySelector('#story-actions .replica-hint');
 const instructions=['','拖动汽车','拖动或点击','', '把菜放上桌',''];
 if(hint){hint.textContent=instructions[currentStory];hint.hidden=[0,3,5].includes(currentStory);}
 const copy=document.getElementById('story-copy');if(copy&&[3,5].includes(currentStory))copy.textContent='';
 if(copy&&currentStory===0)copy.textContent='我想挨着你坐，但没敢。';
 document.getElementById('story-kicker').hidden=[0,5].includes(currentStory);
 const caption=document.getElementById('memory-caption');if(caption)caption.textContent='';
};
