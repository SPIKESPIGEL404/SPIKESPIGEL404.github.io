---
title: Agent–Environment Interaction
author: Kelsen
project: BitRouter
url: https://bitrouter.ai
sheets: 10
---

# Agent–Environment Interaction

> In human–computer interaction the person is the agent and the computer the environment. Here an AI agent runs the loop, and the person becomes part of its environment: the one who writes the limits and the score.

## 01 · Cover

### Agent–Environment Interaction

![Sheet 01](../img/F01-Cover.webp)

A design portfolio about one project, BitRouter, read through one idea: when an AI agent is the user, the person becomes part of its environment.

```json
{
  "page": 1,
  "role": "cover",
  "thesis": "agent-environment interaction",
  "project": "BitRouter"
}
```

## 02 · Philosophy

### Same loop. Roles reversed.

![Sheet 02](../img/F02-Loop.webp)

Observe, act, get back a new state and a score, adapt. In human–computer interaction (HCI) a person ran this loop on a computer. Now an AI agent runs it, and the person becomes part of its environment: the one who writes the limits and the score.

BitRouter is that environment. It sends each AI request to a suitable model and runs a market for spare computing capacity. To the agent it is the world; inside it, a second learner picks the supply.

Read on: three questions (sheets 3–5), three answers to one event — a seller taking capacity back (sheets 6–8).

```json
{
  "page": 2,
  "loop": [
    "observe",
    "act",
    "state+reward",
    "learn"
  ],
  "hci": {
    "agent": "human",
    "env": "computer"
  },
  "aei": {
    "agent": "ai",
    "env": [
      "computer",
      "human: rules, reward"
    ]
  }
}
```

## 03 · Research · Lens: Product

### Cheap is a trade-off, not a feature.

![Sheet 03](../img/F03-Product-R.webp)

**Q:** Which uncertainty should the buyer accept, the platform absorb, the seller bear?

Drawn as a zoning plan: each stage of a request — quote, match, queue, execute, settle — is a zone, and every zone says who carries the risk inside it.

The user here is a company that buys AI computing in bulk and resells it. Lower price is only worth something if the uncertainty it brings lands on someone who agreed to carry it.

```json
{
  "page": 3,
  "lens": "product",
  "stages": [
    "quote",
    "match",
    "queue",
    "execute",
    "settle"
  ],
  "parties": [
    "buyer",
    "platform",
    "seller"
  ]
}
```

## 04 · Research · Lens: Engineering

### Same word, different system.

![Sheet 04](../img/F04-Eng-R.webp)

**Q:** How does a promise become system behavior?

Drawn as elevation against section: what a word promises on the outside, and what the system actually does inside.

- **wait ≠ completion**: an estimate of delay is not a guarantee of finish
- **retry ≠ resume**: a retried request starts again
- **price cap ≠ budget cap**: a per-unit limit does not bound total spend
- **switch provider ≠ switch model**: the model stays pinned
- **verified ≠ trusted**: a check is not a relationship

```json
{
  "page": 4,
  "lens": "engineering",
  "distinctions": [
    "wait!=completion",
    "retry!=resume",
    "price_cap!=budget_cap",
    "provider!=model",
    "verified!=trusted"
  ]
}
```

## 05 · Research · Lens: Design

### Three ways to hand over control.

![Sheet 05](../img/F05-Design-R.webp)

**Q:** How much control should a person hand over — and how do they see where it ends?

Drawn as a typology, the way an architect compares building types before choosing one.

- **T1 · control room**: the person sets everything, watches everything
- **T2 · preset rooms**: the person picks a ready-made profile
- **T3 · bounded field**: the person draws the boundary; the agent moves freely inside — explored further

```json
{
  "page": 5,
  "lens": "design",
  "typologies": [
    "control_room",
    "preset_rooms",
    "bounded_field"
  ],
  "selected": "bounded_field"
}
```

## 06 · Experiment · Lens: Product

### When a seller takes capacity back

![Sheet 06](../img/F06-Product-E.webp)

The zoning plan from sheet 3, built as a site model, with one event inside it.

- **Reclaim scope**: Sellers may withdraw any time; only unpromised capacity leaves without obligation.
- **Accepted requests**: Finished elsewhere — or cancelled and refunded if no compliant seller exists before the deadline.
- **Interruptible mode**: Separate, cheaper, opt-in.

**A:** Elastic for sellers, predictable for buyers: the platform carries the gap.

```json
{
  "page": 6,
  "event": "seller.reclaim",
  "policy": {
    "unpromised": "free_to_leave",
    "accepted": "complete_elsewhere|cancel+refund",
    "interruptible": "opt_in"
  }
}
```

## 07 · Experiment · Lens: Engineering

### One event, four states

![Sheet 07](../img/F07-Eng-E.webp)

The section from sheet 4, built as a cut building: the same reclaim, handled differently on every floor.

- **unmatched**: released, no cost
- **matched**: re-matched to seller B
- **executing**: re-run at seller B, never above budget
- **settled**: untouched
- **failure path**: cancel and refund; retry, not resume

**A:** Handle a reclaim by the request’s state, never by guess: four states, four rules, each covered by tests.

```json
{
  "page": 7,
  "event": "seller.reclaim",
  "states": {
    "unmatched": "release",
    "matched": "rematch(B)",
    "executing": "rerun(B, cost<=budget)",
    "settled": "noop"
  },
  "failure": "cancel+refund",
  "tests": "covered"
}
```

## 08 · Experiment · Lens: Design

### Delegate inside a boundary

![Sheet 08](../img/F08-Design-E.webp)

The bounded field from sheet 5, built with gates the agent can and cannot pass — each written in the person's words.

- **open**: may change provider · keep the model
- **shut**: never above the budget
- **timed**: may wait · never past the deadline
- **filtered**: cheaper supply · same data recipients

**A:** Draw the wall in the person’s words; let every step of the agent cite it.

In progress: a test where 6–8 operators predict what the agent does after “the seller just took capacity back.”

```json
{
  "page": 8,
  "gates": [
    {
      "rule": "may change provider, keep the model",
      "state": "open"
    },
    {
      "rule": "never above the budget",
      "state": "shut"
    },
    {
      "rule": "may wait, never past the deadline",
      "state": "timed"
    },
    {
      "rule": "cheaper supply, same data recipients",
      "state": "filtered"
    }
  ],
  "study": "in_progress"
}
```

## 09 · Result

### What held, where it stops

![Sheet 09](../img/F09-Result.webp)

A detail drawing of one joint — “ETA ≠ promise” — where a person's sentence (“Just make it cheaper.”) becomes product, then engineering (“Waiting can be estimated, never promised.”), then design.

- **Measured**: Terminal-Bench 2.1: cost per trial $0.83 → $0.49 (−40.9%); task pass rate 81.25% vs 81.56% control
- **Built**: Reclaim handled across four request states
- **In progress**: Operator prediction test
- **Stops**: One benchmark setup; a 0.3-point gap is not proof

**A:** The question moved from “which model should this task use?” to “on what terms can this capacity be had?” — and “how does a person state a trade-off they accept?”

```json
{
  "page": 9,
  "benchmark": "Terminal-Bench 2.1",
  "cost_per_trial": {
    "before": 0.83,
    "after": 0.49,
    "delta": "-40.9%"
  },
  "pass_rate": {
    "bitrouter": 0.8125,
    "control": 0.8156
  },
  "limits": [
    "single setup",
    "gap not significant"
  ]
}
```

## 10 · Next

### Who does the agent work for?

![Sheet 10](../img/F10-Next.webp)

**Q:** When buyer, platform and seller pull apart, whose interest do the defaults encode — and can a person tell from the agent’s record when it acted against them?

This question can't be answered from inside the company that sets the defaults. It needs a place where design, policy and engineering are argued in the same room.

After that: sovereign agents — intelligence that answers to the person it serves.

- **Why Stanford d.school**: Spark · The Loft · Designing for Physical AI · Leadership Lab · Leticia Britos Cavagnaro and Riff

```json
{
  "page": 10,
  "next_question": "who does the agent work for?",
  "direction": "sovereign agents"
}
```

---

BitRouter: https://bitrouter.ai
