(() => {
  const feedbackMap = new Map([
    ['begin-story', 'welcome'],
    ['secret-ask', 'memory'],
    ['open-film', 'memory'],
    ['collect-memory', 'memory'],
    ['film-to-birthday', 'map'],
    ['blow', 'wish'],
    ['replica-blow', 'wish'],
    ['birthday-to-gifts', 'gift'],
    ['open-ribbon-accessible', 'reveal'],
    ['pull-ribbon', 'reveal'],
    ['peek', 'reveal'],
    ['finale-open', 'reveal'],
    ['finale-close', 'close'],
    ['dialog-confirm', 'gift'],
    ['dialog-peek', 'reveal'],
  ]);

  const decorate = (root = document) => {
    root.querySelectorAll('.button, .gift-card, #pull-ribbon').forEach((element) => {
      if (!(element instanceof HTMLElement)) return;
      const id = element.id;
      const type = feedbackMap.get(id)
        || (element.classList.contains('gift-card') ? 'gift' : null)
        || (element.matches('.hero-copy > .button') ? 'memory' : null);
      if (!type) return;
      element.classList.add('scene-feedback');
      element.dataset.feedback = type;
      if (!element.querySelector(':scope > .feedback-ripple')) {
        const ripple = document.createElement('span');
        ripple.className = 'feedback-ripple';
        ripple.setAttribute('aria-hidden', 'true');
        element.append(ripple);
      }
      if (!element.dataset.feedbackBound) {
        element.dataset.feedbackBound = 'true';
        element.addEventListener('pointerdown', () => trigger(element), { passive: true });
        element.addEventListener('click', () => trigger(element));
        element.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') trigger(element);
        });
      }
    });
  };

  const trigger = (element) => {
    if (element.disabled || element.hidden) return;
    const now = performance.now();
    if (element.__lastFeedback && now - element.__lastFeedback < 120) return;
    element.__lastFeedback = now;
    element.classList.remove('is-pressed');
    void element.offsetWidth;
    element.classList.add('is-pressed');
    element.classList.add('is-held');
    window.setTimeout(() => element.classList.remove('is-held'), 110);
    window.setTimeout(() => element.classList.remove('is-pressed'), 340);
  };

  decorate();
  new MutationObserver(() => decorate()).observe(document.body, { childList: true, subtree: true });
})();
