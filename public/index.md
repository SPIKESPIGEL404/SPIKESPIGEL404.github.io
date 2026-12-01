---
name: Kelsen Liu
role: [designer, engineer]
now: Co-founder & CEO, BitRouter (https://bitrouter.ai)
thesis: agent–environment interaction
pages: [/, /aei/, /bitrouter/, /spareinference/, /aimo/, /x402-flash/, /fightlens/, /about/]
---

# Kelsen Liu

I design environments for AI agents, and build them.

Designer and engineer. Co-founder & CEO of BitRouter, an open-source model router written in Rust. When software acts for us, the rules it follows become the interface. I draw them so a person can read them, and ship them so an agent has to follow them.

## One line of work: agent–environment interaction

Each project builds one layer of the environment an AI agent acts in.

#### thesis
- **thesis** — [agent–environment interaction](/aei/) · hci, inverted: the agent acts, the person writes the rules.

#### work
- **judgment** — bitrouter · choosing a model on the person's terms. $33,000 in grants, cornell & flashbots accelerator. /bitrouter/
- **trust** — spareinference.ai · a market for spare inference that strangers can rely on; the bitrouter team's cloud product (now). /spareinference/
- **companionship** — aimo · an ai companion that lives with you. concept wearable; amico, its open-source runtime, shipped with a paper. /aimo/

#### studies
- **agency** — x402-flash · agents that pay their own way. finalist & winner, coinbase developer platform track, ethglobal new york (2025). /x402-flash/
- **perception** — fightlens · an agent that sees who struck whom. 1st place, real-time video agents hack, nyc (2026). /fightlens/

## About

- Now: Co-founder & CEO, BitRouter
- Education: NYU Steinhardt — Media, Culture & Communication, 2026 (minors: Business of Entertainment, Media & Technology; Math & CS)
- Contact: https://cal.com/kelsenliu

---

# Case study: Agent–Environment Interaction (/aei/)

Role: co-founder & CEO, design and engineering · Project: BitRouter · 2026

## 00 Thesis — Same loop. Roles reversed.

Observe, act, get back a new state and a score, adapt. In human–computer interaction a person ran this loop on a computer. Now an AI agent runs it, and the person becomes part of its environment: the one who writes the limits and the score. BitRouter is that environment. It sends each AI request to a suitable model and runs a market for spare computing capacity.

```yaml
# human–computer interaction
agent: human
environment: computer
# agent–environment interaction
agent: ai_agent
environment: [bitrouter, models, tools, human]
human_writes: [rules, reward]
loop: observe → act → state + reward → learn
```

## 01 Three questions (research, drawn flat)

### Product — Cheap is a trade-off, not a feature. (zoning plan)

**Q:** Which uncertainty should the buyer accept, the platform absorb, the seller bear?

Stages: quote, match, queue, execute, settle. First user: a company that buys AI computing in bulk and resells it.

### Engineering — Same word, different system. (section)

**Q:** How does a promise become system behavior?

- wait ≠ completion
- retry ≠ resume
- price cap ≠ budget cap
- switch provider ≠ switch model
- verified ≠ trusted

### Design — Three ways to hand over control. (typology)

**Q:** How much control should a person hand over — and how do they see where it ends?

- T1 control room: the person flips every switch
- T2 preset rooms: choose a room; the furniture is fixed
- T3 bounded field: draw the wall and its gates; the agent roams inside (explored)

## 02 One event — When a seller takes capacity back

### Product — site model

- Reclaim scope: sellers may withdraw any time; only unpromised capacity leaves without obligation.
- Accepted requests: finished elsewhere, or cancelled and refunded if no compliant seller exists before the deadline.
- Interruptible mode: separate, cheaper, opt-in.

**A:** Elastic for sellers, predictable for buyers: the platform carries the gap.

### Engineering — One event, four states

| state | rule |
| --- | --- |
| unmatched | released, no cost |
| matched | re-matched to seller B |
| executing | re-run at seller B, never above budget (retry, not resume) |
| settled | untouched |

No compliant seller before the deadline → cancel and refund.

**A:** Handle a reclaim by the request's state, never by guess: four states, four rules, each covered by tests.

### Design — Delegate inside a boundary

- open: may change provider · keep the model
- shut: never above the budget
- timed: may wait · never past the deadline
- filtered: cheaper supply · same data recipients

**A:** Draw the wall in the person's words; let every step of the agent cite it.

Planned (not yet run): 6–8 operators predict what the agent does after "the seller just took capacity back".

## 03 Result — What held, where it stops

| configuration | reward | cost / trial |
| --- | ---: | ---: |
| gpt-5.6-sol only | 81.56% | $0.830 |
| BitRouter | 81.25% | $0.490 (−40.9%) |
| random model mix | 76.50% | $0.553 |

Terminal-Bench 2.1, strict 80-task common-valid set, frozen API prices. Research benchmark, not an official submission. Study: https://github.com/bitrouter/bitrouter/blob/main/benchmarks/002-2026-09-07-tbench-v2.1-router-random-study.md

- Built: reclaim handled per request state, four rules, each covered by tests.
- Planned: operator prediction test (not yet run).
- Stops: one benchmark setup; a 0.3-point reward gap is not proof of equal quality.

```diff
- which model should this task use?
+ on what terms can this capacity be had?
+ how does a person state a trade-off they accept?
```

## 04 Next — Who does the agent work for?

When buyer, platform and seller pull apart, whose interest do the defaults encode — and can a person tell from the agent's record when it acted against them?

After that: sovereign agents — intelligence that answers to the person it serves.
