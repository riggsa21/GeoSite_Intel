document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.querySelector('.message-section');
  const slides = [...panel.querySelectorAll('.message-slide')];
  const choices = [...panel.querySelectorAll('[data-slide]')];
  const pause = panel.querySelector('[data-pause]');
  const count = panel.querySelector('.message-count');
  let current = 0, paused = reduced.matches, hovering = false, focused = false, timer;
  function schedule() {
    clearInterval(timer);
    if (!paused && !hovering && !focused && !document.hidden) timer = setInterval(() => show((current + 1) % slides.length, false), 7000);
  }
  function show(index, announce = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; slide.classList.toggle('is-active', i === current); });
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
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.remove('is-pending'); observer.unobserve(entry.target); } }), {threshold:.08});
    document.querySelectorAll('.services-section > div,.section-heading,.card,.split-info > div,.action-inner').forEach(element => { element.classList.add('slide-reveal','is-pending'); observer.observe(element); });
    document.documentElement.classList.add('slide-ready');
  }
});
