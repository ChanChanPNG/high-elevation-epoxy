/* Shared progressive-enhancement motion layer. Native scrolling stays intact. */
(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  let enabled = !preference.matches;
  const progress = document.createElement('div');
  progress.className = 'motion-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  const sync = () => {
    root.classList.toggle('motion-on', enabled);
    schedule();
  };
  preference.addEventListener('change', () => { enabled = !preference.matches; sync(); });

  // Preserve the existing heading markup and natural spaces for selection and reading.
  document.querySelectorAll('main h1, main h2').forEach(heading => {
    let index = 0;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) { fragment.append(document.createTextNode(word)); return; }
        const mask = document.createElement('span');
        mask.className = 'motion-word';
        const inner = document.createElement('span');
        inner.textContent = word;
        inner.style.setProperty('--word-index', Math.min(index++, 18));
        mask.append(inner); fragment.append(mask);
      });
      node.replaceWith(fragment);
    });
    heading.classList.add('motion-heading');
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting, boundingClientRect}) => {
      if (isIntersecting) target.classList.add('is-visible');
      else if (boundingClientRect.top > innerHeight) target.classList.remove('is-visible');
    });
  }, { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  const groups = '.service-card,.panel,.additional,.warranty,.proof-grid>div,.gallery img,details,.footer-grid>div,.footer-bottom';
  const selectors = groups + ',main h1,main h2,main .eyebrow,main p,.actions,.hero-trust,.scroll-link,.contact-phone,.service-area,.bottom-cta .button';
  document.querySelectorAll(selectors).forEach(el => {
    if (el.parentElement.closest(groups)) return;
    el.classList.add('motion-reveal');
    const peers = Array.from(el.parentElement.children);
    const delay = el.closest('.legal') ? 0 : Math.min(peers.indexOf(el), 4) * 65;
    el.style.setProperty('--reveal-delay', delay + 'ms');
    observer.observe(el);
  });

  let frame = 0;
  const hero = document.querySelector('.hero');
  function paint() {
    frame = 0;
    const range = Math.max(1, root.scrollHeight - innerHeight);
    const fraction = Math.min(1, Math.max(0, scrollY / range));
    root.style.setProperty('--page-progress', fraction);
    root.classList.toggle('motion-scrolled', scrollY > 45);
    if (!enabled) return;
    if (hero) {
      const t = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / hero.offsetHeight));
      hero.style.setProperty('--hero-shift', `${t * 80}px`);
      hero.style.setProperty('--hero-zoom', 1.02 + t * .21);
      hero.style.setProperty('--hero-copy-shift', `${t * 80}px`);
      hero.style.setProperty('--hero-opacity', 1 - t * .65);
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  // Pointer effects are limited to precise pointers and do no work on touch scrolling.
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.service-card').forEach(card => {
      card.classList.add('motion-tilt');
      card.addEventListener('pointermove', e => {
        if (!enabled) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty('--tilt-x', x);
        card.style.setProperty('--tilt-y', -y);
        card.style.setProperty('--tilt-angle', `${Math.hypot(x,y) * 7}deg`);
      });
      card.addEventListener('pointerleave', () => card.style.setProperty('--tilt-angle', '0deg'));
    });
    document.querySelectorAll('.button:not(:disabled),.outline').forEach(button => {
      button.addEventListener('pointermove', e => {
        if (!enabled) return;
        const r = button.getBoundingClientRect();
        button.style.translate = `${(e.clientX-r.left-r.width/2)*.14}px ${(e.clientY-r.top-r.height/2)*.2}px`;
      });
      button.addEventListener('pointerleave', () => { button.style.translate = ''; });
    });
    document.querySelectorAll('.bottom-cta').forEach(el => el.addEventListener('pointermove', e => {
      if (!enabled) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${(e.clientX-r.left)/r.width*100}%`);
      el.style.setProperty('--spot-y', `${(e.clientY-r.top)/r.height*100}%`);
    }));
  }
  document.addEventListener('click', e => {
    if (!enabled || preference.matches || !e.target.closest('a,button') || !e.detail) return;
    const ring = document.createElement('i');
    ring.className = 'motion-ripple'; ring.setAttribute('aria-hidden','true');
    ring.style.left = `${e.clientX}px`; ring.style.top = `${e.clientY}px`;
    document.body.append(ring);
    ring.addEventListener('animationend', () => ring.remove(), {once:true});
  });
  addEventListener('pageshow', schedule);
  // Let the first entrance play when the preview notice closes.
  const notice = document.querySelector('#preview');
  if (notice?.open) {
    notice.addEventListener('close', sync, {once:true});
    observer.disconnect();
    notice.addEventListener('close', () => {
      document.querySelectorAll('.motion-reveal').forEach(el => observer.observe(el));
    }, {once:true});
  } else sync();
})();
