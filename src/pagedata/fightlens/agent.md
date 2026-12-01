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
- show the change with the number (previous estimate tick, striped change)
- one tap back to the evidence (replay every exchange)
- say what it is not ("uncalibrated prototype estimate", "not verified hits; not damage")
- a second view for checking the model: audience view for the fight, data console for the people checking the model

## two estimates on the same frames
first 30 s of a ufc round: frames-only stayed at 85–99% for one fighter; with cosmos verdicts the estimate crossed to the other at 0:14, who went on to win. one round, one run, uncalibrated. cosmos also missed a head kick at 0:24.

## design decisions
- unknown is an answer: unclear contact stays unknown instead of being forced into hit or miss
- the heatmap only counts: it shows detected strikes and says nothing about injury or force
