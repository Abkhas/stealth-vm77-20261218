// THE STATUE GARDEN — campaign data.
// One rule runs the whole game: guards only see movement.
// Freeze in a pose among the statues and you are furniture.
export const WINGS = 21;
export const HALLS_PER_WING = 16;
export const HALLS = WINGS * HALLS_PER_WING;          // 336 halls
export const WARDENS_PER_HALL = 4;
export const WARDENS = HALLS * WARDENS_PER_HALL;      // 1,344 wardens
export const MEDALS_PER_HALL = 3;
export const MEDALS = HALLS * MEDALS_PER_HALL;        // 1,008 medals
export const PLINTHS_PER_HALL = 48;

// The four named wardens of every hall. Each sweeps his own cone on his
// own turn timer and forgets your last plinth on his own forget timer.
export const WARDEN_ROSTER = [
  { name: "MIRA",    coat: "#c2255c", turnEveryS: 3.2, forgetS: 9,  coneDeg: 52, rangePx: 340 },
  { name: "OTTO",    coat: "#1971c2", turnEveryS: 4.1, forgetS: 7,  coneDeg: 46, rangePx: 310 },
  { name: "SABLE",   coat: "#5f3dc4", turnEveryS: 2.7, forgetS: 12, coneDeg: 58, rangePx: 360 },
  { name: "JUNIPER", coat: "#0b7285", turnEveryS: 3.8, forgetS: 8,  coneDeg: 50, rangePx: 325 },
];

// Plinth grid of one hall: 8 columns x 6 rows of statues. Standing frozen
// beside a plinth is "furniture" — the safest square in the garden.
export function plinthGrid(hallIndex) {
  const plinths = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 8; col++) {
      plinths.push({
        id: row * 8 + col,
        col, row,
        x: 120 + col * 112,
        y: 150 + row * 74,
        pose: (col + row + hallIndex) % 4, // 0 reach, 1 bow, 2 point, 3 kneel
      });
    }
  }
  return plinths;
}

export function hallSeed(hallIndex) {
  // Deterministic per-hall variation: warden posts rotate, crown moves.
  return {
    hall: hallIndex,
    wing: Math.floor(hallIndex / HALLS_PER_WING),
    crownPlinth: (hallIndex * 13 + 29) % PLINTHS_PER_HALL,
    vaultPlinth: (hallIndex * 7 + 3) % PLINTHS_PER_HALL,
    exitSide: hallIndex % 2 === 0 ? "east" : "west",
  };
}
