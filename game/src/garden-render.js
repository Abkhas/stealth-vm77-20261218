// Canvas render: ONE giant hall fills the frame. Statue rows, four
// named wardens with red-rimmed cones, you frozen gold among the grey.
// The scene must say the rule before any label does.
export function drawHall(ctx, state) {
  const { W, H, plinths, wardens, player, crown, exitSide, banner } = state;
  // marble floor with checker + carpet runner
  ctx.fillStyle = "#20303a"; ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 13; x++) {
    ctx.fillStyle = (x + y) % 2 ? "#263a45" : "#1c2c35";
    ctx.fillRect(x * 80, 92 + y * 62, 80, 62);
  }
  ctx.fillStyle = "#7a1f2b"; ctx.fillRect(0, 330, W, 64);
  ctx.fillStyle = "#93303d"; ctx.fillRect(0, 338, W, 48);
  // rule banner
  ctx.fillStyle = "#0d1b22"; ctx.fillRect(0, 0, W, 92);
  ctx.fillStyle = "#ffd43b"; ctx.font = "bold 34px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("GUARDS ONLY SEE MOVEMENT — FREEZE AND YOU ARE FURNITURE", W / 2, 42);
  ctx.fillStyle = "#e7f5ff"; ctx.font = "bold 20px sans-serif";
  ctx.fillText(banner, W / 2, 74);
  // exit arch
  const ex = exitSide === "east" ? W - 58 : 58;
  ctx.fillStyle = "#ffe08a"; ctx.fillRect(ex - 34, 300, 68, 130);
  ctx.fillStyle = "#7a4a12"; ctx.font = "bold 19px sans-serif";
  ctx.fillText("DAWN", ex, 292); ctx.fillText("GATE", ex, 452);
  // cones under statues
  for (const w of wardens) {
    const half = (w.coneDeg * Math.PI / 180) / 2;
    ctx.beginPath(); ctx.moveTo(w.x, w.y);
    ctx.arc(w.x, w.y, w.rangePx, w.facing - half, w.facing + half);
    ctx.closePath();
    ctx.fillStyle = w.state === "WARY" || w.state === "CAUGHT"
      ? "rgba(255,60,35,0.34)" : "rgba(255,90,40,0.20)";
    ctx.fill();
    ctx.strokeStyle = "#ff3b1f"; ctx.lineWidth = 3; ctx.stroke();
  }
  // statues on plinths
  for (const p of plinths) {
    ctx.fillStyle = "#495057"; ctx.fillRect(p.x - 26, p.y + 16, 52, 16);
    ctx.fillStyle = "#adb5bd";
    ctx.beginPath(); ctx.arc(p.x, p.y - 22, 13, 0, 7); ctx.fill();
    ctx.fillRect(p.x - 10, p.y - 12, 20, 30);
    ctx.strokeStyle = "#868e96"; ctx.lineWidth = 6;
    ctx.beginPath();
    if (p.pose === 0) { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 24, p.y - 26); }
    if (p.pose === 1) { ctx.moveTo(p.x, p.y - 6); ctx.lineTo(p.x + 18, p.y + 8); }
    if (p.pose === 2) { ctx.moveTo(p.x, p.y - 4); ctx.lineTo(p.x + 28, p.y - 4); }
    if (p.pose === 3) { ctx.moveTo(p.x, p.y + 8); ctx.lineTo(p.x + 16, p.y + 16); }
    ctx.stroke();
  }
  // crown
  if (crown) {
    ctx.fillStyle = "#ffd43b"; ctx.font = "bold 30px sans-serif";
    ctx.fillText("♛", crown.x, crown.y - 44);
  }
  // player: gold statue when frozen, red thief when moving
  const frozen = player.speed <= 14;
  ctx.fillStyle = frozen ? "#ffd43b" : "#ff3b1f";
  ctx.beginPath(); ctx.arc(player.x, player.y - 26, 16, 0, 7); ctx.fill();
  ctx.fillRect(player.x - 12, player.y - 14, 24, 38);
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
  ctx.strokeRect(player.x - 30, player.y - 52, 60, 84);
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 18px sans-serif";
  ctx.fillText(frozen ? "YOU · FROZEN" : "YOU · MOVING!", player.x, player.y + 48);
  // wardens
  for (const w of wardens) {
    ctx.fillStyle = w.coat;
    ctx.beginPath(); ctx.arc(w.x, w.y, 26, 0, 7); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 16px sans-serif";
    ctx.fillText(w.name, w.x, w.y + 5);
    if (w.state === "WARY") {
      ctx.fillStyle = "#e03131"; ctx.fillRect(w.x - 38, w.y - 62, 76, 30);
      ctx.fillStyle = "#fff"; ctx.font = "bold 20px sans-serif";
      ctx.fillText("WARY", w.x, w.y - 40);
    }
  }
}
