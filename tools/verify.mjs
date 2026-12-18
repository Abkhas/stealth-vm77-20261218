// Bot proof: plays the sight rules across every hall. Counts are real.
import { HALLS, WARDENS, MEDALS, WARDEN_ROSTER, plinthGrid, hallSeed } from "../game/src/campaign-data.js";
import { makeWarden, watchTick, searchTarget } from "../game/src/warden-sight.js";
import { blindDashEV, settle, CAUGHT_PAYS } from "../game/src/garden-economy.js";

let frozenSafe = 0, movingCaught = 0, memoryOk = 0, nearMissOk = 0;
for (let h = 0; h < HALLS; h++) {
  const plinths = plinthGrid(h);
  const seed = hallSeed(h);
  const roster = WARDEN_ROSTER[h % 4];
  // Warden staring straight at the crown plinth.
  const crown = plinths[seed.crownPlinth];
  const w = makeWarden(roster, crown.x - 200, crown.y, 0);
  // 1) Frozen in the cone beside the plinth: SEEN 78% cools to safe in 6s.
  w.seenPct = 78;
  const frozen = { x: crown.x, y: crown.y, speed: 0, besidePlinth: true, lastPlinthId: crown.id };
  for (let t = 0; t < 60; t++) watchTick(w, frozen, 0.1);
  if (w.seenPct <= 31) nearMissOk++;
  if (w.seenPct < 40 && w.state !== "CAUGHT") frozenSafe++;
  // 2) Moving in the same cone: caught, and he remembers your plinth.
  const w2 = makeWarden(roster, crown.x - 200, crown.y, 0);
  const moving = { x: crown.x, y: crown.y, speed: 190, besidePlinth: false, lastPlinthId: crown.id };
  for (let t = 0; t < 40 && w2.state !== "CAUGHT"; t++) watchTick(w2, moving, 0.1);
  if (w2.state === "CAUGHT") movingCaught++;
  const target = searchTarget(w2, plinths);
  if (target && target.plinthId === crown.id) memoryOk++;
}
const ev = blindDashEV();
const caughtPays = settle("carry", true, 30, 0, 0);
console.log(`halls=${HALLS} wardens=${WARDENS} medals=${MEDALS}`);
console.log(`frozen-in-cone safe ${frozenSafe}/${HALLS}, near-miss 78%-><=31% in 6s ${nearMissOk}/${HALLS}`);
console.log(`moving-in-cone caught ${movingCaught}/${HALLS}, memory searches last plinth ${memoryOk}/${HALLS}`);
console.log(`blind dash EV $${ev}, caught pays $${caughtPays}`);
const pass = frozenSafe === HALLS && movingCaught === HALLS && memoryOk === HALLS
  && nearMissOk === HALLS && ev === -410 && caughtPays === CAUGHT_PAYS;
console.log(pass ? `BOT PASS ${HALLS}/${HALLS}` : "BOT FAIL");
process.exit(pass ? 0 : 1);
