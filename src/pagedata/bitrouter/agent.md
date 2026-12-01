# bitrouter
an open-source router that learns the agent's loop. routing layer · 2025– · co-founder · rust · apache-2.0
$33,000 in grants · cornell & flashbots accelerator
https://github.com/bitrouter/bitrouter

## how it works
- route: picks a tier for every call (strong, balanced, economy)
- observe: records cost, latency and the verifier's verdict
- learn: a contextual bandit updates the policy; a person publishes each revision

## result (terminal-bench 2.1, 80 tasks, frozen prices)
| config | reward | cost / trial |
| --- | ---: | ---: |
| gpt-5.6-sol only | 81.56% | $0.830 |
| bitrouter | 81.25% | $0.490 (−40.9%) |
| random mix | 76.50% | $0.553 |

## design decisions
- rules in files you own (yaml, versioned, diffable)
- adaptive, not a black box
- drop-in: change one base url