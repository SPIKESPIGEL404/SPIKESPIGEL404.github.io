# bitrouter
an open-source router that learns which model each agent call needs. routing layer · 2025– · co-founder · rust · apache-2.0
$33,000 in grants · cornell & flashbots accelerator
https://github.com/bitrouter/bitrouter

an agent makes hundreds of model calls per task, and most don't need the strongest model. bitrouter is one rust binary between the agent and every model provider. the operator writes the rules; bitrouter routes each call within them, records what happened and adjusts.

## how it works
- route: picks a tier for every call (strong, balanced, economy)
- observe: records cost, latency and the verifier's verdict
- learn: a contextual bandit updates the policy, and a person publishes each revision

## result (terminal-bench 2.1, 80 tasks, frozen prices)
| config | reward | cost / trial |
| --- | ---: | ---: |
| gpt-5.6-sol only | 81.56% | $0.830 |
| bitrouter | 81.25% | $0.490 (−40.9%) |
| random mix | 76.50% | $0.553 |

3b tokens a month routed within three months.

## design decisions
- rules in files you own: the policy is a yaml file you can version, diff, and publish on purpose
- a policy you can read, chosen over an opaque scorer that was stronger
- drop-in: change one base url