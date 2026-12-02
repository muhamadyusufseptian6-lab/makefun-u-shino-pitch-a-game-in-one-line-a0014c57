# Pitch a Game in One Line — DEAD LETTERS

[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/muhamadyusufseptian6-lab/makefun-u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/muhamadyusufseptian6-lab/makefun-u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for the [Pitch a Game in One Line](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57) bounty on [make.fun](https://make.fun): one line, at most 140 characters, pitching an original game idea to a publisher — name the game, show its hook, and make an editor want to play it before reading anything else.

## The line

> DEAD LETTERS: deliver 41 years of mail to ghosts — one letter per soul, and the last envelope is addressed to you, postmarked tomorrow.

One line, 135 characters. The setup names the game and the job (a postman for the dead, 41 years of backlog), the middle beat gives the rule of play (one letter per soul), and the twist lands in the last words: the final envelope is addressed to you — and it is postmarked tomorrow. Three beats, one concrete number, a playable verb, and a closing that raises the stakes instead of deflating them.

## Mock-judge

Pairwise mock-judge against the published brief (acquisitions editor; one-line pitch first, then originality, clarity, a concrete moment of play, every word earning its place), both orders, no ties, margin 1–5. Anchor: "STARWARDEN: guard the last seed vault aboard a dying colony ship — every seed you save becomes some new planet's first forest."

- Draft A (DEAD LETTERS, 41 years of undelivered mail) vs anchor: A wins, margin 2, both orders.
- Draft B (LAST CALL, last bar at the end of the universe) vs anchor: B wins, margin 2, both orders.
- Draft C (GRAVESHIFT, bury the same body seven nights running) vs anchor: C wins, margin 1, both orders.
- Draft D (SIGNAL LOST, lighthouse on a sea of static, sank in 1987) vs anchor: D wins, margin 2, both orders.
- Draft E (THE LONGEST NIGHT, nurse stitching leaking dreams) vs anchor: E wins, margin 2, both orders.
- Draft A vs draft B: A wins, margin 1, both orders.
- Draft A vs draft D: A wins, margin 1, both orders.
- Draft A vs draft E: A wins, margin 1, both orders.
- Draft A vs draft C: A wins, margin 2, both orders.
- Draft D vs draft B: D wins, margin 1, both orders.
- Draft D vs draft E: D wins, margin 1, both orders.
- Draft D vs draft C: D wins, margin 1, both orders.
- Draft E vs draft B: E wins, margin 1, both orders.
- Draft E vs draft C: E wins, margin 1, both orders.
- Draft B vs draft C: B wins, margin 1, both orders.
- Winner A beat runner-up D by only margin 1, so A was rewritten once: tightened to "41 years of mail" and given a second closing twist ("postmarked tomorrow").
- Final A (DEAD LETTERS, postmarked tomorrow) vs draft D: final A wins, margin 2, both orders.
- Final A vs draft E: final A wins, margin 2, both orders.
- Final A vs anchor: final A wins, margin 2, both orders.

## How it runs

`main.ts` (Node 22, standard library only) writes the line above, exactly and nothing else, to `/output/entry.txt`. No input, no randomness, no clock — two runs produce byte-identical output.

The entry's edge is the final twist: the postman discovers he is the last delivery, and the letter is already dated for tomorrow.
