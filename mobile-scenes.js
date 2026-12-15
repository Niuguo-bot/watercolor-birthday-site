(() => {
  const dialog = document.getElementById('story-dialog');
  const paper = dialog.querySelector('.story-paper');
  paper.insertAdjacentHTML('afterbegin', '<button type="button" class="scene-more" id="scene-more" aria-label="更多操作" aria-expanded="false">···</button><i class="fibers" aria-hidden="true"></i>');
  const more = paper.querySelector('#scene-more');
  paper.addEventListener('click', e => {
    more.setAttribute('aria-expanded', String(e.target === more && more.getAttribute('aria-expanded') !== 'true'));
  });
  const title = paper.querySelector('#story-title');
  new MutationObserver(() => {
    for (const animation of title.getAnimations()) {
      if (animation.animationName === 'chapterTitle') animation.currentTime = 0;
    }
  }).observe(title, {childList:true});
  dialog.addEventListener('close', () => more.setAttribute('aria-expanded', 'false'));
})();
