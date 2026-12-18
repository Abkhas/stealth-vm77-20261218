// THE STATUE GARDEN — playable loop.
// WASD/arrows move (wardens see you), release keys to freeze into a pose
// (you are furniture), Q cycles pose, 1 bank, 2 topple, 3 bell, 4 carry,
// N next hall, R retry.
import { WARDEN_ROSTER, plinthGrid, hallSeed, HALLS } from "./campaign-data.js";
import { makeWarden, watchTick } from "./warden-sight.js";
import { besidePlinth, toppleDecoy, POSES } from "./statue-cover.js";
import { BANK_UNSEEN, CARRY_CROWN, PLANNER, settle } from "./garden-economy.js";
import { drawHall } from "./garden-render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
let hall = 0, state, keys = {}, last = performance.now();

function reset(h) {
  const seed = hallSeed(h);
  const plinths = plinthGrid(h);
  const posts = [[210, 210], [810, 210], [210, 520], [810, 520]];
  const wardens = WARDEN_ROSTER.map((r, i) =>
    makeWarden(r, posts[i][0], posts[i][1], Math.atan2(360 - posts[i][1], 512 - posts[i][0])));
  state = {
    W, H, plinths, wardens, seed,
    player: { x: 120, y: 360, speed: 0, pose: 0, lastPlinthId: 24, besidePlinth: false },
    crown: plinths[seed.crownPlinth], exitSide: seed.exitSide,
    carrying: false, decoys: 0, bells: 0, t: 0, over: null,
    banner: `HALL ${h + 1}/${HALLS} · BANK $${BANK_UNSEEN} UNSEEN OR CARRY THE CROWN $${CARRY_CROWN} — CAUGHT MOVING = LOSE ALL`,
  };
}
reset(0);

addEventListener("keydown", (e) => {
  keys[e.key.toLowerCase()] = true;
  const p = state.player;
  if (e.key === "q" || e.key === "Q") p.pose = (p.pose + 1) % POSES.length;
  if (e.key === "n" || e.key === "N") { hall = (hall + 1) % HALLS; reset(hall); }
  if (e.key === "r" || e.key === "R") reset(hall);
  if (state.over) return;
  if (e.key === "1") state.over = `BANKED $${settle("bank", false, state.t | 0, state.decoys, state.bells)} UNSEEN`;
  if (e.key === "2") {
    const near = besidePlinth(p, state.plinths) || state.plinths[27];
    toppleDecoy(state.wardens, near); state.decoys++;
  }
  if (e.key === "3") { for (const w of state.wardens) w.facing = 0; state.bells++; }
  if (e.key === "4") state.carrying = true;
});
addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const p = state.player;
  if (!state.over) {
    state.t += dt;
    let dx = 0, dy = 0;
    if (keys["a"] || keys["arrowleft"]) dx -= 1;
    if (keys["d"] || keys["arrowright"]) dx += 1;
    if (keys["w"] || keys["arrowup"]) dy -= 1;
    if (keys["s"] || keys["arrowdown"]) dy += 1;
    const len = Math.hypot(dx, dy) || 1;
    p.speed = (dx || dy) ? 190 : 0;
    p.x = Math.max(40, Math.min(W - 40, p.x + dx / len * p.speed * dt));
    p.y = Math.max(120, Math.min(H - 90, p.y + dy / len * p.speed * dt));
    const near = besidePlinth(p, state.plinths);
    p.besidePlinth = !!near;
    if (near && p.speed === 0) p.lastPlinthId = near.id;
    for (const w of state.wardens) {
      w.turnInS -= dt;
      if (w.turnInS <= 0) { w.facing += Math.PI / 2; w.turnInS = w.turnEveryS; }
      watchTick(w, p, dt);
      if (w.state === "CAUGHT") {
        state.over = `${w.name} CAUGHT YOU MOVING — LOSE ALL ($0)`;
      }
    }
    const ex = state.exitSide === "east" ? W - 58 : 58;
    if (state.carrying && Math.hypot(p.x - ex, p.y - 365) < 46) {
      state.over = `CROWN OUT THE DAWN GATE: $${settle("carry", false, state.t | 0, state.decoys, state.bells)}`;
    }
  }
  drawHall(ctx, state);
  // thin planner footer
  ctx.fillStyle = "#0d1b22"; ctx.fillRect(0, H - 44, W, 44);
  ctx.fillStyle = "#e7f5ff"; ctx.font = "bold 17px sans-serif"; ctx.textAlign = "left";
  ctx.fillText(PLANNER.map((s) => `${s.key} ${s.label}`).join("   ·   "), 18, H - 16);
  const worst = Math.max(...state.wardens.map((w) => w.seenPct));
  ctx.fillStyle = worst >= 40 ? "#ff6b6b" : "#8ce99a";
  ctx.textAlign = "right";
  ctx.fillText(state.over || `SEEN ${worst.toFixed(0)}% · POSE ${POSES[p.pose]} · DAWN -$2/s`, W - 18, H - 16);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
