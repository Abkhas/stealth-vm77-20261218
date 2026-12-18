// Statue cover: poses, plinth adjacency, and the topple decoy.
// Matching the pose of the statue beside you makes you furniture faster.
export const POSES = ["REACH", "BOW", "POINT", "KNEEL"];
export const FURNITURE_RADIUS_PX = 46;

export function besidePlinth(player, plinths) {
  let best = null, bestD = Infinity;
  for (const p of plinths) {
    const d = Math.hypot(player.x - p.x, player.y - p.y);
    if (d < bestD) { bestD = d; best = p; }
  }
  return bestD <= FURNITURE_RADIUS_PX ? best : null;
}

export function poseMatches(player, plinth) {
  return plinth !== null && player.pose === plinth.pose;
}

// Toppling a statue is loud: every warden turns to the crash for 4s.
// It costs money and it costs a statue the garden will miss.
export const TOPPLE_COST = 40;
export const TOPPLE_GAZE_S = 4;
export function toppleDecoy(wardens, plinth) {
  for (const w of wardens) {
    w.facing = Math.atan2(plinth.y - w.y, plinth.x - w.x);
    w.turnInS = Math.max(w.turnInS, TOPPLE_GAZE_S);
    w.rememberedPlinth = plinth.id; // they search the crash, not you
  }
  return { cost: TOPPLE_COST, gazeS: TOPPLE_GAZE_S, atPlinth: plinth.id };
}
