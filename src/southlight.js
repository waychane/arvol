import southlight from '../examples/plans/southlight.json' with { type: 'json' };

// Keep samples out of the core and brightness presets out of exported plans.
// The card imports only this example, while the editors offer the full catalog.
export const SAMPLE_ID = southlight.id;

const englishLights = {
  'lounge.glow': 'Lounge light', 'dining.glow': 'Dining light',
  'kitchen.spots': 'Kitchen', 'office.glow': 'Study light',
  'sleep.cove': 'Bedside', 'bath.spots': 'Bathroom', 'foyer.spots': 'Entry light',
};

export function southlightPlan(chinese) {
  const plan = structuredClone(southlight);
  if (!chinese) {
    plan.name = 'Southlight';
    const [floor] = plan.floors;
    floor.name = 'Main floor';
    for (const room of floor.rooms) {
      const name = room.name;
      room.name = room.aliases[0];
      room.aliases = [name];
    }
    for (const light of floor.deviceAnchors) light.name = englishLights[light.id];
  }
  return plan;
}

export function sampleBrightness() {
  return new Map([['lounge.glow', 0.68], ['dining.glow', 0.45], ['sleep.cove', 0.32]]);
}
