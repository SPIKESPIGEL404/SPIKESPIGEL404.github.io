# fightlens
a real-time video agent that sees who struck whom, and what it changed. perception · oct 2026.
1st place, real-time video agents hack (nyc) · won an nvidia dgx spark
role: idea, product design, frontend
https://github.com/SPIKESPIGEL404/fightlens

## how it works
- track: yolo pose keeps fighters a and b apart and proposes strikes from limb motion
- verify: nvidia cosmos reviews a short clip: landed, blocked, missed, unknown
- estimate: a decisions model updates win probability; each update links to its exchange

## designing the screen
- show the change, not only the number (previous estimate tick, striped change)
- one tap back to the evidence (replay every exchange)
- say what it is not ("uncalibrated prototype estimate", "not verified hits; not damage")
- two readers, two views: audience view and data console

## same frames, two estimates
first 30 s of a ufc round: frames-only stayed at 85–99% for one fighter; with cosmos verdicts the estimate crossed to the other at 0:14, who went on to win. one round, one run, uncalibrated.

## design decisions
- unknown is an answer
- evidence before estimate
- a heatmap is not a diagnosis
