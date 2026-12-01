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

## the buyer's side: predictable, not only cheap
- a receipt for every request: paid vs market
- a price cap and a budget; spending stops at the budget
- every response names the precision it was served at
- failed providers are retried; failed attempts cost $0

## an honest price
- 0% markup: tokens × live price
- priority bids pay just above the next bid, never the maximum
- providers pass quality checks before selling, and keep being checked

## not yet tested
next: 6–8 operators predict what happens after a reclaim; redesign where they guess wrong.
