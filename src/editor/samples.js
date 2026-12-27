import { SAMPLE_ID, southlightPlan } from '../southlight.js';
import sample50 from '../../examples/plans/apt_50m2.json' with { type: 'json' };
import sample100 from '../../examples/plans/apt_100m2.json' with { type: 'json' };
import sample160 from '../../examples/plans/apt_160m2.json' with { type: 'json' };

// Templates are bundled so an offline editor cannot silently substitute
// a different floor plan when a sample URL fails.
export const DEFAULT_TEMPLATE = 'template:' + SAMPLE_ID;
export const samples = [
  { id: SAMPLE_ID, zh: '南窗 · 72㎡', en: 'Southlight · 72 m²', create: southlightPlan },
  { id: sample50.id, zh: '50㎡ 一室一厅', en: '50 m² · One bedroom', create: () => structuredClone(sample50) },
  { id: sample100.id, zh: '100㎡ 三室两厅', en: '100 m² · Three bedrooms', create: () => structuredClone(sample100) },
  { id: sample160.id, zh: '160㎡ 不规则户型', en: '160 m² · Irregular plan', create: () => structuredClone(sample160) },
];

export function samplePlan(id, chinese) {
  const entry = samples.find(item => item.id === id);
  if (!entry) throw Error('Unknown sample: ' + id);
  return entry.create(chinese);
}
