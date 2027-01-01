// A native host can reserve a rail before passing the viewport to HA.
export function railCredit(rail, margin, gap) {
  return Math.max(0, margin) + (rail > 0 && Math.abs(gap - rail) <= 2 ? rail : 0);
}

// A hidden WebView can defer both resize callbacks and animation frames.
// Keep the normal height in CSS viewport units. A shorter visual viewport
// (for example, with the keyboard open) still bounds the editor.
export function panelHeight(top, inner, visual, dynamic) {
  const offset = Math.max(0, top);
  if (dynamic && (!visual || visual >= inner - 1)) return `calc(100dvh - ${offset}px)`;
  return Math.max(0, (visual || inner) - offset) + 'px';
}

export function watchViewport(host, panel, refreshScene) {
  const viewport = window.visualViewport;
  const dynamic = window.CSS?.supports('height', '100dvh');
  const menu = panel.querySelector('#haMenuBtn');
  const probe = panel.querySelector('.rail-probe');
  let frame, early, late;
  const measure = () => {
    frame = 0;
    const rect = host.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    if (!width || !rect.width || (viewport && Math.abs(viewport.scale - 1) > .01)) return;
    const gap = window.screen.width - width;
    const left = probe.offsetHeight, right = probe.offsetWidth;
    panel.classList.toggle('has-rail', !!(left || right));
    panel.style.setProperty('--hc-left', railCredit(left, rect.left, gap) + 'px');
    panel.style.setProperty('--hc-right', railCredit(right, width - rect.right, gap) + 'px');
    // Dashboard cards share rail measurements but own their height. Scrolling
    // past a card must not resize it or create a second menu button.
    if (!menu) return;
    if ((viewport?.height || window.innerHeight) > rect.top) {
      host.style.setProperty('--hc-height', panelHeight(rect.top, window.innerHeight, viewport?.height, dynamic));
    }
    // Keep the menu accessible when HA uses an overlay drawer.
    menu.hidden = !host.narrow && rect.left >= 44 && Math.abs(rect.left - left) > 2;
  };
  const queue = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  // WebKit can report screen bounds after the final resize event.
  const settle = () => {
    queue();
    clearTimeout(early);
    clearTimeout(late);
    early = setTimeout(flush, 150);
    late = setTimeout(() => { flush(); refreshScene(); }, 750);
  };
  function flush() {
    if (frame) cancelAnimationFrame(frame);
    measure();
  }
  const observer = new ResizeObserver(settle);
  for (const el of [host, panel, probe]) observer.observe(el);
  const events = [[window, 'resize'], [window, 'orientationchange'], [window, 'pageshow'],
    [document, 'visibilitychange'], [viewport, 'resize'], [viewport, 'scroll']];
  for (const [target, type] of events) target?.addEventListener(type, settle);
  measure();
  settle();
  return {
    settle,
    dispose() {
      observer.disconnect();
      for (const [target, type] of events) target?.removeEventListener(type, settle);
      cancelAnimationFrame(frame);
      clearTimeout(early);
      clearTimeout(late);
    },
  };
}
