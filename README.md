# THE STATUE GARDEN

![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)
![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm77-20261218/rank.svg)
![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm77-20261218/reward.svg)

Entry for [best stealth game](https://make.fun/c/best-stealth-game-20261216-1200) on make.fun.

**GUARDS ONLY SEE MOVEMENT. FREEZE = FURNITURE.** You are a thief in a
statue garden at night, gold among the grey marble. Four named wardens —
MIRA, OTTO, SABLE, JUNIPER — sweep red-rimmed cones across one giant
hall of statue rows, each on his own turn timer (2.7–4.1s) and forget
timer (7–12s). A cone can wash over you all night while you hold a pose
beside a plinth: you are furniture, and SEEN cools 26%/s. Move inside a
cone and SEEN climbs 46%/s to caught. A warden who glimpsed you
remembers the plinth you left and searches there first — move once,
then be furniture somewhere else. A near miss is not a bust: freeze and
78% cools to 31% in 6 seconds while MIRA goes WARY.

The decision: **bank $310 unseen** at the vault plinth, or **carry the
Crown $640** to the dawn gate — caught moving pays $0, lose all.
Topple a statue (-$40) and every gaze turns to the crash for 4s; ring
the bell rope (-$45) and all cones swing east; dawn costs -$2/s;
dashing blind through cones you did not read is negative-EV (-$410).

336 halls (21 wings x 16) · 1,344 wardens · 1,008 medals · 48 plinths
per hall · bot proof 336/336: frozen-in-cone safe everywhere,
moving-in-cone caught everywhere, memory searches the last plinth
everywhere (`node tools/verify.mjs`).

Play: open `game/index.html`. WASD/arrows move, release to freeze,
Q cycle pose, 1 bank, 2 topple, 3 bell, 4 carry, N next hall, R retry.
