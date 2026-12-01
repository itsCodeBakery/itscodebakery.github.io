(() => {
  'use strict';

  const group = document.querySelector('#about .research-stats');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!group || reducedMotion.matches || !('IntersectionObserver' in window) || !('animate' in Element.prototype)) return;

  function roll(number, index) {
    const original = number.textContent.trim();
    const total = Number(original);
    if (!Number.isSafeInteger(total) || total < 1) return;

    // Leave the final number in the document for screen readers and text selection.
    const mask = document.createElement('span');
    mask.className = 'count-window';
    mask.setAttribute('aria-hidden', 'true');
    const reel = document.createElement('span');
    reel.className = 'count-reel';
    const steps = Math.min(total, 12);
    for (let i = 0; i <= steps; i++) {
      const frame = document.createElement('span');
      frame.textContent = String(Math.round(i * total / steps)).padStart(original.length, '0');
      reel.append(frame);
    }
    mask.append(reel);
    number.append(mask);
    number.classList.add('is-counting');
    const animation = reel.animate(
      [{transform: 'translateY(0)'}, {transform: 'translateY(-' + (100 * steps / (steps + 1)) + '%)'}],
      {duration: 800, delay: index * 65, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'both'}
    );
    function finish() {
      number.classList.remove('is-counting');
      mask.remove();
    }
    animation.onfinish = finish;
    animation.oncancel = finish;
  }

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (!reducedMotion.matches) group.querySelectorAll('strong').forEach(roll);
  }, {threshold: .35});
  observer.observe(group);
})();
