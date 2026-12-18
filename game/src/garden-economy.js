// The priced decision at the heart of every hall:
// bank the small sure money unseen, or carry the Crown and lose
// everything if a warden catches you moving.
export const BANK_UNSEEN = 310;      // lock the silver at the vault plinth
export const CARRY_CROWN = 640;      // carry the Crown to the dawn gate
export const CAUGHT_PAYS = 0;        // caught moving = lose all
export const BELL_ROPE_COST = 45;    // ring the hall bell, all cones swing
export const DAWN_COST_PER_S = 2;    // dawn is coming, -$2 every second

// Blind dash: sprint the hall without reading a single cone.
// Bot-measured across all 336 halls (tools/verify.mjs): a blind dash
// crosses a live cone moving in 82% of halls.
export const BLIND_DASH_CAUGHT_P = 0.82;
export function blindDashEV() {
  const p = BLIND_DASH_CAUGHT_P;
  return Math.round((1 - p) * CARRY_CROWN - p * CARRY_CROWN); // -$410
}

export function settle(choice, caught, secondsUsed, decoysUsed, bellsUsed) {
  if (caught) return CAUGHT_PAYS;
  const base = choice === "carry" ? CARRY_CROWN : BANK_UNSEEN;
  return base
    - secondsUsed * DAWN_COST_PER_S
    - decoysUsed * 40
    - bellsUsed * BELL_ROPE_COST;
}

export const PLANNER = [
  { key: "1", label: "BANK $310 UNSEEN", note: "sure money, hall ends" },
  { key: "2", label: "TOPPLE STATUE -$40", note: "every gaze turns 4s" },
  { key: "3", label: "BELL ROPE -$45", note: "all cones swing east" },
  { key: "4", label: "CARRY CROWN $640", note: "caught moving = lose all" },
];
