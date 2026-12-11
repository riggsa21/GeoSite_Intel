document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.querySelector('.message-section');
  const slides = [...panel.querySelectorAll('.message-slide')];
  const choices = [...panel.querySelectorAll('[data-slide]')];
  const pause = panel.querySelector('[data-pause]');
  const count = panel.querySelector('.message-count');
  panel.classList.add('carousel-ready');
  let animations = [];
  let current = 0, paused = reduced.matches, hovering = false, focused = false, timer;
  function schedule() {
    clearInterval(timer);
    if (!paused && !hovering && !focused && !document.hidden) timer = setInterval(() => show((current + 1) % slides.length, false), 7000);
  }
  function show(index, announce = true) {
    const next = (index + slides.length) % slides.length;
    const outgoing = slides[current];
    const direction = index < current ? -1 : 1;
    const changed = current !== next;
    animations.forEach(animation => animation.cancel());
    animations = [];
    current = next;
    slides.forEach((slide, i) => { slide.hidden = false; slide.classList.toggle('is-active', i === current); slide.inert = i !== current; if(i !== current) slide.setAttribute('aria-hidden','true'); else slide.removeAttribute('aria-hidden'); });
    if(changed && !reduced.matches){
      const timing = {duration:1100,easing:'cubic-bezier(.22,.61,.36,1)'};
      animations = [outgoing.animate([{transform:'translateX(0)',visibility:'visible'},{transform:`translateX(${-direction*110}%)`,visibility:'visible'}],timing),slides[current].animate([{transform:`translateX(${direction*110}%)`},{transform:'translateX(0)'}],timing)];
    }
    choices.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
    count.setAttribute('aria-live', announce ? 'polite' : 'off');
    count.textContent = `Message ${current + 1} of ${slides.length}`;
  }
  choices.forEach((button, i) => button.addEventListener('click', () => { show(i); schedule(); }));
  panel.querySelector('[data-previous]').addEventListener('click', () => { show(current - 1); schedule(); });
  panel.querySelector('[data-next]').addEventListener('click', () => { show(current + 1); schedule(); });
  function updatePause(){ pause.textContent = paused ? 'Play messages' : 'Pause messages'; pause.setAttribute('aria-pressed',String(paused)); schedule(); }
  pause.addEventListener('click', () => { paused = !paused; updatePause(); });
  panel.addEventListener('mouseenter', () => { hovering = true; schedule(); });
  panel.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  panel.addEventListener('focusin', () => { focused = true; schedule(); });
  panel.addEventListener('focusout', event => { if (!panel.contains(event.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { if(reduced.matches) { paused = true; updatePause(); } });
  panel.querySelector('.message-controls').hidden = false;
  show(0, false); updatePause();
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.remove('is-pending'); observer.unobserve(entry.target); } }), {threshold:0,rootMargin:'0px 0px -60px 0px'});
    const groups = [['.hero-copy','left'],['.report-hero','right'],['.message-layout > div:first-child','left'],['.message-layout > div:last-child','right'],['.services-section > div:first-child','left'],['.service-list article','right'],['.section-heading','left'],['.card','up'],['.split-info > div:first-child','left'],['.steps > div','right'],['.automation-band .wrap > div','left'],['.action-inner > div','left'],['.action-inner > a','right']];
    groups.forEach(([selector,direction]) => document.querySelectorAll(selector).forEach((element,i) => { element.classList.add('slide-reveal','is-pending'); element.dataset.entrance = direction; element.style.setProperty('--entrance-delay',`${Math.min(i,2)*140}ms`); observer.observe(element); }));
    document.documentElement.classList.add('slide-ready');
    document.documentElement.classList.add('entrances-starting');
    requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('entrances-starting')));
  }
});
