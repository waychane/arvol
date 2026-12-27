// Compatibility entry for existing cards. Studio and schema 1.0 clients use
// the core directly and never need to import the classic Studio or its parser.
import { isV1FloorPlan, prepareModel } from './core/index.js';
import { bindLights, requestCardPlan } from './adapters/home-assistant.js';
import { SAMPLE_ID, sampleBrightness, southlightPlan } from './southlight.js';
import { prepareLegacy } from './legacy/plan.js';

export { makeStore, visibleLamps } from './core/index.js';
export { readLamp, command } from './adapters/home-assistant.js';

export function prepare({ plan, bindings, sample }, options) {
  // Only explicit sample configurations opt in. Existing cards without a
  // plan, including cards with six Studio bindings, keep their original IDs.
  if (plan === undefined && sample !== undefined) {
    if (sample !== SAMPLE_ID || options?.saved) throw Error('Unknown or unavailable sample');
    const chinese = Boolean(options?.chinese);
    return {
      model: prepareModel(southlightPlan(chinese)), links: new Map(), isV1: true,
      builtin: false, sample, chinese, demo: true, initialBrightness: sampleBrightness(),
    };
  }
  if (plan !== undefined && (!plan || typeof plan !== 'object' || Array.isArray(plan))) {
    throw Error('Expected a floor plan object');
  }
  if (isV1FloorPlan(plan)) {
    return { ...bindLights(prepareModel(plan), bindings, options), isV1: true, builtin: false };
  }
  const { model, builtin, initialBrightness } = prepareLegacy(plan);
  return { ...bindLights(model, bindings, options), isV1: false, builtin, initialBrightness };
}

export async function fetchCardPlan(hass, config) {
  const res = await requestCardPlan(hass, config);
  const plan = prepare(
    { plan: res.plan, bindings: res.bindings },
    { saved: true, hasStaleBindings: res.hasStaleBindings === true },
  );
  return { plan, source: res.source };
}
