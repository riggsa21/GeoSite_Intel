document.addEventListener('DOMContentLoaded',()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const selectors='.hero-copy,.hero .hero-wrap > div,.compact-hero > .wrap,main > section > .wrap > h2,main > section > .wrap > p,main > section.wrap > h2,main > section.wrap > p,.section-heading,.service-list article,.card,.split-info > div,.steps > div,.gsi-visual-grid > div,.gsi-price-grid > div,.action-inner > div,.action-inner > a,.automation-band .wrap > div,main figure,main .about-panel,main .publication';
 const selected=[...document.querySelectorAll(selectors)];
 // Animate containers once; nested text inherits the same entrance.
 const elements=selected.filter(el=>!selected.some(parent=>parent!==el&&parent.contains(el)));
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('is-waiting');observer.unobserve(entry.target)}}),{threshold:0,rootMargin:'0px 0px -35px 0px'});
 elements.forEach((el,i)=>{el.classList.add('gsi-materialize','is-waiting');el.style.setProperty('--material-delay',`${i%3*90}ms`)});
 // Commit the hidden state before observing: even the initial viewport animates.
 document.documentElement.classList.add('gsi-motion');
 requestAnimationFrame(()=>requestAnimationFrame(()=>elements.forEach(el=>observer.observe(el))));
 reduced.addEventListener('change',()=>{if(reduced.matches){elements.forEach(el=>el.classList.remove('is-waiting'));observer.disconnect()}});
 document.addEventListener('focusin',event=>{elements.filter(el=>el.contains(event.target)).forEach(el=>el.classList.remove('is-waiting'))});
});
