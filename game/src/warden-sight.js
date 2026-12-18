// Warden sight: movement is the only thing a warden can see.
// A frozen player inside a cone is furniture — SEEN decays.
// A moving player inside a cone is a thief — SEEN climbs to caught.
// A warden who glimpsed motion remembers the plinth it came from and
// searches there first (belief state), then forgets on his own timer.
export const MOVE_VISIBLE_SPEED = 14;   // px/s — slower than this is a statue
export const SEEN_RISE_PER_S = 46;      // moving in cone: +46%/s
export const SEEN_DECAY_FROZEN_PER_S = 17; // frozen anywhere: -17%/s
export const SEEN_DECAY_FURNITURE_PER_S = 26; // frozen beside a plinth
export const WARY_AT = 40;
export const CAUGHT_AT = 100;

export function angleDiff(a, b) {
  let d = (a - b) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

export function inCone(warden, px, py) {
  const dx = px - warden.x, dy = py - warden.y;
  const dist = Math.hypot(dx, dy);
  if (dist > warden.rangePx) return false;
  const half = (warden.coneDeg * Math.PI / 180) / 2;
  return angleDiff(Math.atan2(dy, dx), warden.facing) <= half;
}

// One simulation tick for one warden watching the player.
// player: {x, y, speed, besidePlinth, lastPlinthId}
export function watchTick(warden, player, dt) {
  const seen = inCone(warden, player.x, player.y);
  const moving = player.speed > MOVE_VISIBLE_SPEED;
  if (seen && moving) {
    warden.seenPct = Math.min(CAUGHT_AT, warden.seenPct + SEEN_RISE_PER_S * dt);
    warden.rememberedPlinth = player.lastPlinthId;   // belief: search here first
    warden.forgetInS = warden.forgetS;
    warden.state = warden.seenPct >= CAUGHT_AT ? "CAUGHT"
      : warden.seenPct >= WARY_AT ? "WARY" : "GLIMPSED";
  } else {
    const decay = player.besidePlinth && !moving
      ? SEEN_DECAY_FURNITURE_PER_S : SEEN_DECAY_FROZEN_PER_S;
    warden.seenPct = Math.max(0, warden.seenPct - decay * dt);
    if (warden.forgetInS > 0) {
      warden.forgetInS -= dt;
      if (warden.forgetInS <= 0) warden.rememberedPlinth = null;
    }
    warden.state = warden.seenPct >= WARY_AT ? "WARY"
      : warden.rememberedPlinth !== null ? "SEARCHING" : "CALM";
  }
  return warden;
}

export function makeWarden(rosterEntry, x, y, facing) {
  return {
    ...rosterEntry, x, y, facing,
    seenPct: 0, state: "CALM",
    rememberedPlinth: null, forgetInS: 0, turnInS: rosterEntry.turnEveryS,
  };
}

// Where a searching warden looks next: the remembered plinth first.
export function searchTarget(warden, plinths) {
  if (warden.rememberedPlinth === null) return null;
  const p = plinths[warden.rememberedPlinth];
  return p ? { x: p.x, y: p.y, plinthId: p.id } : null;
}
