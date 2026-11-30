// This deferred entry runs after the markup exists, including on a double-click.
(() => {
  const started = Symbol.for('zek.v2.entry');
  if (document[started]) return;
  document[started] = true;
  const base = document.currentScript.src;
  try { if (localStorage.getItem('zek-v2-language') === 'en') document.documentElement.lang = 'en'; } catch {}
  const traversing = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const previous = history.state?.zekReading;
  const readingY = traversing && previous?.url === location.href && previous.width === innerWidth ? previous.y : null;
  function remember() {
    // Store this history entry, not the last position for the entire site.
    try { history.replaceState({ ...history.state, zekReading: { url: location.href, y: scrollY, width: innerWidth } }, ''); } catch {}
  }
  window.addEventListener('pagehide', remember);
  document.addEventListener('scrollend', remember);
  const anchor = location.hash.slice(1);
  if (Number.isFinite(readingY) || (!traversing && ['about', 'selected', 'archive', 'social', 'contact'].includes(anchor))) {
    // The native fragment may land before the dynamic sections above it have height.
    // A real interaction or history traversal always takes precedence over this startup correction.
    const pending = new AbortController();
    let sizes;
    document.documentElement.classList.add('aligning-fragment');
    const presented = document.readyState === 'complete' ? Promise.resolve() :
      new Promise(resolve => window.addEventListener('pageshow', resolve, { once: true }));
    const stop = () => { pending.abort(); sizes?.disconnect(); document.documentElement.classList.remove('aligning-fragment'); };
    for (const name of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'hashchange', 'pagehide']) {
      window.addEventListener(name, stop, { capture: true, passive: true, signal: pending.signal });
    }
    const align = () => {
      if (pending.signal.aborted || location.hash.slice(1) !== anchor) return;
      if (Number.isFinite(readingY)) {
        if (Math.abs(scrollY - readingY) > 1) window.scrollTo({ top: readingY, behavior: 'instant' });
      } else {
        const target = document.getElementById(anchor);
        if (target && Math.abs(target.getBoundingClientRect().top) > 1) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    };
    document.addEventListener('zek:ready', () => {
      align();
      // Late text metrics can change an earlier chapter without another load event.
      // Observe layout only, then release completely on the first navigation intent.
      sizes = new ResizeObserver(align);
      for (const chapter of document.querySelectorAll('main > section, body > footer')) {
        if (!Number.isFinite(readingY) && chapter.id === anchor) break;
        sizes.observe(chapter);
      }
      // The browser may restore a saved offset after load, undoing the first alignment.
      Promise.all([document.fonts.ready, presented]).then(() => requestAnimationFrame(() => {
        requestAnimationFrame(() => { align(); document.documentElement.classList.remove('aligning-fragment'); });
      }));
    }, { once: true, signal: pending.signal });
  }
  function loadClassic() {
    const script = document.createElement('script');
    const runtime = new URL('./local/app.js', base);
    if (document.documentElement.hasAttribute('data-release-root')) runtime.search = new URL(base).search;
    script.src = runtime.href;
    document.head.append(script);
  }
  // Published pages use the same split, minified runtime without fetching the development modules.
  if (location.protocol === 'file:' || document.documentElement.hasAttribute('data-release-root')) return loadClassic();

  const primary = document.createElement('script');
  primary.type = 'module';
  primary.src = new URL('./app.mjs', base);
  // Element errors cover an unavailable module graph. An exception in an app
  // that already executed goes to window instead; do not replay its listeners.
  primary.addEventListener('error', loadClassic, { once: true });
  document.head.append(primary);
})();
