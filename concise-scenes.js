/* One narrative sentence per story; controls already explain their own actions. */
(()=>{
 const copy=['聊了很久，饭没怎么吃。\n我想挨着你坐，但没敢。','每次你开车来接我，我都很期待。','一起看《大明王朝1566》。','','我做饭，你在旁边。',''];
 stories.forEach((s,i)=>{s.copy=copy[i];s.captions=['','','',''];});
 const previous=setupStoryInteraction;
 setupStoryInteraction=function(){previous();const el=document.getElementById('story-copy');el.textContent=copy[currentStory];el.hidden=!copy[currentStory];document.getElementById('story-kicker').hidden=true;document.querySelectorAll('#story-actions .replica-hint').forEach(n=>{n.textContent='';n.hidden=true;});};
})();