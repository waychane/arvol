import { normalize } from '../../vendor/house-control/web/src/config.js';
import studio from '../../vendor/house-control/web/public/plans/studio.json' with { type: 'json' };
import { sanitizePlanData } from '../importers/json.js';

// Classic cards are the only consumers of the original Studio and parser.
// Keep the six anchor IDs stable for existing dashboard configurations.
const defaultPlan = {
  ...studio,
  camera: { azimuth: 27, elevation: 49 },
  rooms: studio.rooms.map(room => room.id === 'main' ? { ...room, floor: 'oak' } : room),
  openings: studio.openings.map(o => o.type === 'window' ? { ...o, sill: 0.38, head: 2.43 } : o),
  furniture: [
    { type: 'bed', pos: [1.22, 1.27], width: 1.66 },
    { type: 'nightstand', pos: [2.45, 0.41] },
    { type: 'desk', pos: [4.9, 0.5], width: 1.68 },
    { type: 'rug', pos: [2.04, 3.52], size: [2.80, 1.92] },
    { type: 'sofa', pos: [2.04, 4.16], rot: 180, width: 2.35 },
    { type: 'coffeeTable', pos: [2.04, 3.1], width: 0.86 },
    { type: 'bookshelf', pos: [0.28, 4.11], rot: 90 },
    { type: 'kitchen', pos: [4.73, 4.38], rot: 180, width: 2.49, upper: false },
    { type: 'vanity', pos: [6.95, 0.41], width: 1.14, wallMirror: false },
    { type: 'shower', pos: [7.91, 0.7] },
    { type: 'toilet', pos: [6.67, 1.92], rot: 90 },
    { type: 'sideboard', pos: [8.08, 3.73], rot: -90, width: 1.62 },
  ],
  lights: studio.lights.filter(l => !l.seasonal).map(l => l.id === 'main.shelf'
    ? { ...l, color: '#ffad70', intensity: 0.52 }
    : { ...l, capabilities: ['brightness'] }),
};

export function prepareLegacy(plan) {
  const builtin = plan === undefined;
  const raw = sanitizePlanData(builtin ? defaultPlan : plan);
  const model = normalize({ ...raw, acs: [], tvs: [], cameras: [], vacuums: [], scenes: [] });
  for (const fixture of model.lights) {
    if (!fixture.outlet && !fixture.capabilities.includes('brightness')) {
      fixture.capabilities = [...fixture.capabilities, 'brightness'];
    }
  }
  const initialBrightness = builtin ? new Map([
    ['main.ceiling', 0.85], ['main.bed', 0.48], ['main.shelf', 0.65], ['hall.ceiling', 0.72],
  ]) : undefined;
  return { model, builtin, initialBrightness };
}
