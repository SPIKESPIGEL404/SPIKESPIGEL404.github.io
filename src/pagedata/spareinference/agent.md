# spareinference
a market for spare inference that strangers can rely on. trust · 2026 · the bitrouter team's cloud product (after the open-source bitrouter router)
https://spareinference.ai
role: product design end to end: system, business model, product, frontend, api, cli

providers sell idle model capacity; developers and agents buy it at a live price.

## the seller's side: your traffic first
sellers can take capacity back at any time, even mid-run.
| state | rule |
| --- | --- |
| unmatched | release, no cost |
| matched | re-match to seller b |
| executing | re-run at seller b, never above budget (retry, not resume) |
| settled | untouched |
no compliant seller before the deadline → cancel and refund. interruptible mode: a separate, cheaper tier.

## the buyer's side: cheap and predictable
- a receipt for every request: paid vs market
- a price cap and a budget; spending stops at the budget
- every response names the precision it was served at
- failures are on us: a failed provider is retried on the next one; failed attempts cost $0

## the price
- 0% markup: tokens × live price
- priority by bid: you pay just above the next bid instead of your maximum; no fixed priority multiplier
- providers pass quality checks before selling, and keep being checked

sellers can take capacity back when they need it, and buyers still know what they will pay. the cost of recovering in between falls on the platform.

## not yet tested
we have not put it in front of operators yet. next: 6–8 operators predict what happens after a reclaim; redesign where they guess wrong.
