# aimo
an ai companion that lives with you. companionship · 2025 · co-founder & ceo
https://github.com/bitrouter/amico · paper: https://arxiv.org/abs/2507.14513

most assistants live in someone else's cloud. aimo asked what a companion needs to live with a person: a body that is around all day, memory that stays with that person, and a runtime small enough to run on the body.

## the frame
the model is the constant. perception, action and memory are the variables a designer shapes.

## the companion (concept, never built)
aimo a1: a wearable disc with an e-paper screen, microphone, vibration and nfc.
- listen: hears the day, not only a chat box
- remember: organizes what it heard around the person's needs
- act: vibration, e-paper line, tap to pay on the person's behalf

## what we built: amico
open-source, event-driven agent runtime in rust; compiles to webassembly; five layers (system, models, runtime, workflows, application).
agentbench webshop: 0.61 average reward vs 0.47 for a deepseek-v3 baseline.

## where it stopped
the hardware stayed a render. emotional companionship paid for with crypto never found product–market fit, and the team lacked the depth in hardware design and engineering. the lesson: a permissionless network for trustless ai needed software, not a device. that became bitrouter.
$200k angel round led by iosg ventures. amico stayed open source, with a paper (hongyi yang, yue pan, jiayi xu, kelsen liu).
