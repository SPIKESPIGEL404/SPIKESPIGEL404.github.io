# spareinference
a market for spare capacity, safe to take back. supply layer · part of bitrouter.

sellers lend idle model capacity and may take it back at any time, even mid-run.

## how it works
- reclaim scope: only capacity nobody was promised leaves freely
- accepted work: finished at another seller, or cancelled and refunded before the deadline
- interruptible mode: a separate, cheaper tier

## one event, four states
| state | rule |
| --- | --- |
| unmatched | release, no cost |
| matched | re-match to seller b |
| executing | re-run at seller b, never above budget (retry, not resume) |
| settled | untouched |

no compliant seller before the deadline → cancel and refund.