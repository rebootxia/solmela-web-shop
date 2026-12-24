/* Shared tactile 3D tilt + specular spotlight for showcase cards.
   Automatically disables on touch devices and prefers-reduced-motion. */
(function () {
  const canTilt = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeEl = null;

  function resetCard(el) {
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--glare-op', '0');
  }

  document.addEventListener('pointermove', (e) => {
    if (!canTilt()) return;
    const el = e.target.closest('[data-tilt]');
    if (!el) {
      if (activeEl) { resetCard(activeEl); activeEl = null; }
      return;
    }
    if (activeEl && activeEl !== el) resetCard(activeEl);
    activeEl = el;

    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    const maxDeg = Number(el.dataset.tilt) || 5.5;
    const ry = (px - 0.5) * 2 * maxDeg;
    const rx = (0.5 - py) * 2 * maxDeg;

    el.classList.add('is-tilting');
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-op', '1');
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    if (activeEl) { resetCard(activeEl); activeEl = null; }
  });

  window.addEventListener('blur', () => {
    if (activeEl) { resetCard(activeEl); activeEl = null; }
  });
})();
