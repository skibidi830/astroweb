(() => {
  const site = document.currentScript.dataset.site;
  const targets = {
    astro: '#projects article,.plans article,#steps li,.actions .btn,.contact-actions .btn,summary,.social a',
    cleaning: '.btn,.social a,.svc-link',
    avto: '.button,.secondary',
    potolki: '.cta,.round,summary,.quiz-button',
    flora: '#bloom,#live,.preview,.product,#service article,#reviews article,.primary,.social',
    yogurt: '#scene,#buy,.berry-ingredient,.berry-pack,.berry-review,.berry-set-buy,.berry-delivery-button'
  };
  const enabled = matchMedia('(hover: none) and (prefers-reduced-motion: no-preference), (pointer: coarse) and (prefers-reduced-motion: no-preference)');
  const visible = new Set();
  const timers = new Map();
  const manual = new WeakSet();
  function clear(el) {
    clearTimeout(timers.get(el));
    timers.delete(el);
    el.classList.remove('auto-hover');
  }
  function cycle(el, delay) {
    timers.set(el, setTimeout(() => {
      if (!el.matches(':disabled,[aria-disabled=true],[aria-expanded=true]') && !manual.has(el)) {
        el.classList.add('auto-hover');
      }
      timers.set(el, setTimeout(() => {
        clear(el);
        cycle(el, 3300);
      }, 2150));
    }, delay));
  }
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      const el = entry.target;
      const shown = entry.isIntersecting && entry.intersectionRatio >= .18;
      if (shown && !visible.has(el) && enabled.matches && !document.hidden) {
        visible.add(el);
        cycle(el, 160 + order++ * 320);
      } else if (!shown) {
        visible.delete(el);
        clear(el);
      }
    }
  }, {threshold: [.18]});
  // React может отрисовать кнопки уже после pageshow.
  const changes = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches(targets[site])) observer.observe(node);
        node.querySelectorAll(targets[site]).forEach(el => observer.observe(el));
      }
    }
  });
  function refresh() {
    changes.disconnect();
    observer.disconnect();
    visible.forEach(clear);
    visible.clear();
    if (enabled.matches && !document.hidden) {
      if (site === 'avto') changes.observe(document.body, {childList:true, subtree:true});
      document.querySelectorAll(targets[site]).forEach(el => observer.observe(el));
    }
  }
  // После касания коробкой управляет сам посетитель.
  document.addEventListener('pointerdown', e => {
    const pack = e.target.closest('.berry-pack');
    if (!pack || !visible.has(pack)) return;
    manual.add(pack);
    clear(pack);
    visible.delete(pack);
    observer.unobserve(pack);
  }, {passive:true});
  enabled.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('pagehide', () => {
    changes.disconnect();
    observer.disconnect();
    visible.forEach(clear);
    visible.clear();
  });
})();
