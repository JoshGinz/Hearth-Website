(() => {
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || preference.matches) return;
  const watched=new IntersectionObserver((entries, observer)=>{
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (preference.matches) continue;
      if (entry.target.matches('video')) {
        if (entry.target.paused && !entry.target.currentTime && !entry.target.ended) {
          entry.target.play().catch(()=>{}); // Native controls remain if autoplay is blocked.
        }
      } else entry.target.classList.add('motion-enter');
    }
  },{threshold:.55});
  document.querySelectorAll('.routine-cards article,[data-catalog-motion]').forEach(el=>watched.observe(el));
})();
