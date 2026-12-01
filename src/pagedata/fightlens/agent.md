# fightlens
a real-time video agent that sees who struck whom. perception layer · 2026.
1st place, nvidia prize · vast data hackathon · won an nvidia dgx spark
https://github.com/SPIKESPIGEL404/fightlens

## how it works
- track: yolo pose + bytetrack keep fighters a and b apart
- propose: limb paths toward the opponent mark strike candidates
- verify: a video model reviews a short clip: landed, blocked, missed, unknown

## design decisions
- unknown is an answer
- a heatmap is not a diagnosis