# aimo
an ai companion that lives with you. companionship · 2025 · co-founder & ceo
https://github.com/bitrouter/amico · paper: https://arxiv.org/abs/2507.14513

most assistants live in someone else's cloud. with aimo we asked what a companion would need in order to live with a person. our answer was a body that is around all day, memory that stays with that person, and a runtime small enough to run on the body. we designed the companion. the part we built and shipped was the runtime, amico.

## the frame
we held the model constant and changed what was around it: what the agent can perceive, what it can do, how long it remembers. we thought a better companion would come from widening that world, without needing a bigger model.

## the companion (concept, never built)
aimo a1: a wearable disc with an e-paper screen, microphone, vibration and nfc.
- listen: a microphone on the body, so it hears the day, not just what gets typed into a chat box
- remember: organizes what it heard around the person's needs
- act: vibration, e-paper line, tap to pay on the person's behalf

## what we built: amico
open-source, event-driven agent runtime in rust; compiles to webassembly; five layers (system, models, runtime, workflows, application).
agentbench webshop: 0.61 average reward vs 0.47 for a deepseek-v3 baseline.

## design decisions
- events instead of prompts: a companion should respond to the world around it as well as to a chat box
- zero-cost abstractions: traits and generics, so the same runtime fits a small device

## where it stopped
the hardware stayed a render. emotional companionship paid for with crypto never found product–market fit, and the team lacked the depth in hardware design and engineering. what i took from it: a permissionless network for trustless ai did not need a device. it needed software, and that is where bitrouter started.
$200k angel round led by iosg ventures. amico stayed open source, with a paper (hongyi yang, yue pan, jiayi xu, kelsen liu).
