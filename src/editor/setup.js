// Per-user, per-plan review state is local. A changed revision needs a fresh
// review. Publishing, bindings and dashboard placement always come from HA.
function key(host, id) {
  return `house-control:review:${host._hass.user?.id}:${id}`;
}

export function markProgress(host, skip) {
  const name = key(host, host._activePlanId);
  const value = { revision: host._serverRevision, skip };
  (host._progress ||= new Map()).set(name, value);
  try { localStorage.setItem(name, JSON.stringify(value)); } catch {}
}

export function setupState(host, { id, hasDraft, draftRevision, lightCount, boundLightCount }) {
  const name = key(host, id);
  let value = host._progress?.get(name);
  try { value ||= JSON.parse(localStorage.getItem(name)); } catch {}
  const count = lightCount || 0;
  const linked = Math.min(count, Math.max(0, boundLightCount || 0));
  const sameRevision = !!draftRevision && value?.revision === draftRevision &&
    !(id === host._activePlanId && host._pendingDraft);
  const reviewed = !hasDraft || sameRevision;
  const skipped = !count || (!linked && (!hasDraft || (sameRevision && value.skip === true)));
  const step = !reviewed ? 2 : !linked && !skipped ? 3 : hasDraft ? 4 : 5;
  return { step, reviewed, skipped, count, linked };
}

export function progressState(host) {
  const anchors = host._controller.plan.floors.flatMap(floor =>
    (floor.deviceAnchors || []).filter(anchor => anchor.kind === 'light'));
  return setupState(host, {
    id: host._activePlanId, hasDraft: host._hasDraft, draftRevision: host._serverRevision,
    lightCount: anchors.length,
    boundLightCount: anchors.filter(anchor => Object.hasOwn(host._bindings, anchor.id)).length,
  });
}
