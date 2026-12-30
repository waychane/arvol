import { SAMPLE_ID, southlightPlan } from '../southlight.js';

// Keep benchmark fixtures out of both Studio bundles.
export const DEFAULT_TEMPLATE = 'template:' + SAMPLE_ID;
export const samples = [
  { id: SAMPLE_ID, zh: '南窗（72 m²）', en: 'Southlight (72 m²)', create: southlightPlan },
];

export function samplePlan(id, chinese) {
  if (id !== SAMPLE_ID) throw Error('Unknown sample: ' + id);
  return southlightPlan(chinese);
}
