# x402-flash
agents pay from a buffer, without waiting to settle. agency · aug 2025 · ethglobal new york
role: idea & product design
finalist & winner, coinbase developer platform track · https://ethglobal.com/showcase/x402-flash-yj9wd
https://github.com/SPIKESPIGEL404/x402-flash

## problem
under x402's exact scheme every call waits for on-chain settlement (coinbase's facilitator: ~200 ms, before network round trips).

## how it works
- escrow buffer: the client locks a balance sized to its throughput
- payment proxy: if a direct transfer fails, the contract pays the server from escrow
- flash middleware: wraps x402-express; endpoints accept flash beside standard schemes

response time no longer includes settlement time. the limit on throughput is now the size of the deposit instead of the chain.

## design decisions
- take settlement out of the response: an agent that waits on every call cannot act in real time
- risk is capped by the deposit: bounded once by the buffer instead of being checked call by call
