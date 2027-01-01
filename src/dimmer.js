export const glyph = d => `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const next = glyph('m9 5 7 7-7 7');
const ticks = Array.from({length: 81}, (_, i) =>
  `<path transform="rotate(${-140 + 3.5 * i} 125 125)" d="M125 6v${i % 8 ? 8 : 15}" stroke-width="${i % 8 ? 1.2 : 2}" stroke-linecap="round"/>`
).join('');

function polar(e, dial) {
  const box = dial.getBoundingClientRect();
  const x = e.clientX - box.left - box.width / 2;
  const y = e.clientY - box.top - box.height / 2;
  return { angle: Math.atan2(x, -y) * 180 / Math.PI, radius: Math.hypot(x, y) / box.width };
}

export const level = light => light?.on ? Math.max(1, Math.min(100, Math.round(light.percent) || 1)) : 0;
export const enabled = light => !!light?.available && !light.busy;

export function dimmerHTML(controls) {
  return `<div class="hc-dimmer">
        <svg class="hc-scale" aria-hidden="true" viewBox="0 0 250 250">${ticks}</svg>
        <div class="hc-dial" aria-hidden="true">
          <div class="hc-grip"></div>
          <div class="hc-face">
            <div class="hc-needle"><i></i></div>
            <div class="hc-measure"><span></span><small>%</small></div>
            <span class="hc-caption"></span>
          </div>
        </div>
        <input class="hc-range" type="range" min="1" max="100" step="1">
        ${controls}
      </div>`;
}

// One physical control, with state supplied by the current light or group.
// Changing the scope or its eligible lights cancels an in-progress gesture.
export function createDimmer(host, send, status) {
  const q = selector => host.querySelector(selector);
  const dial = q('.hc-range'), dimmer = q('.hc-dimmer'), marks = q('.hc-scale').children;
  const meter = q('.hc-measure'), caption = q('.hc-caption');
  let active, gesture;

  function paint(value) {
    const numeric = active.available && active.dimmable;
    const text = numeric ? String(value) : status(active);
    meter.firstElementChild.textContent = text;
    meter.lastElementChild.hidden = !numeric;
    meter.classList.toggle('hc-text', !numeric);
    caption.textContent = gesture ? active.adjusting || '' : active.caption || '';
    dial.value = String(value || 1);
    dial.setAttribute('aria-valuetext', numeric && value ? value + '%' : status(active));
    dimmer.style.setProperty('--sweep', (-140 + 2.8 * value) + 'deg');
    dimmer.dataset.numeric = numeric;
    for (let i = 0; i < marks.length; ++i) {
      marks[i].setAttribute('stroke', active.available && value && i <= 0.8 * value
        ? 'var(--signal)' : i % 8 ? 'var(--stroke)' : 'var(--secondary-ink)');
    }
  }

  // Follow the rim by angle, or drag the center vertically/horizontally.
  // Keep this preview local to the dial until a single pointer-up commit.
  function cancel() {
    const old = gesture;
    gesture = null;
    if (old?.pointer != null && dial.hasPointerCapture(old.pointer)) dial.releasePointerCapture(old.pointer);
    if (old && active) paint(level(active));
  }
  function commit() {
    const pending = gesture;
    gesture = null;
    if (!pending || pending.id !== active?.id || !enabled(active) || !active.dimmable) return;
    if (pending.value > 0 && (pending.value !== pending.start || (pending.moved && active.mixed))) send(active.id, pending.value);
    if (active) paint(level(active));
  }
  function slide(e) {
    if (e.pointerId !== gesture?.pointer) return;
    let value;
    if (gesture.linear) {
      const delta = e.clientX - gesture.x - e.clientY + gesture.y;
      if (!gesture.moved && Math.abs(delta) < 3) return;
      value = gesture.start + delta * 0.62;
    } else {
      let { angle, radius } = polar(e, dial);
      if (radius < 0.13) return;
      if (angle - gesture.angle > 180) angle -= 360;
      if (angle - gesture.angle < -180) angle += 360;
      gesture.angle = Math.max(-145, Math.min(145, angle));
      value = (gesture.angle + 140) / 2.8;
    }
    gesture.moved = true;
    gesture.value = Math.max(1, Math.min(100, Math.round(value)));
    paint(gesture.value);
  }
  dial.onpointerdown = e => {
    if (e.button !== 0 || gesture || dial.disabled || !active) return;
    e.preventDefault();
    dial.setPointerCapture(e.pointerId);
    const { angle, radius } = polar(e, dial);
    gesture = { id: active.id, pointer: e.pointerId, linear: radius < 0.32, angle,
      x: e.clientX, y: e.clientY, value: level(active), start: level(active) };
    if (!gesture.linear) slide(e);
  };
  dial.onpointermove = slide;
  dial.onpointerup = e => { if (gesture?.pointer === e.pointerId) commit(); };
  dial.onpointercancel = dial.onlostpointercapture = e => {
    if (gesture?.pointer === e.pointerId) cancel();
  };
  dial.oninput = () => {
    if (gesture?.pointer != null || dial.disabled || !active) return;
    gesture = { id: active.id, start: level(active), value: dial.valueAsNumber };
    paint(gesture.value);
  };
  dial.onchange = () => { if (gesture?.pointer == null) commit(); };
  dial.onblur = () => { if (gesture?.pointer == null) cancel(); };

  function update(next, label) {
    active = next;
    if (!enabled(active) || !active.dimmable || gesture?.id !== active.id) cancel();
    dial.disabled = !enabled(active) || !active.dimmable;
    dial.setAttribute('aria-label', label);
    if (!gesture && active) paint(level(active));
  }

  return { update, cancel };
}
