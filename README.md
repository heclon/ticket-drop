# Ticket Drop

Seat map ticketing built for the minute when sales open. Payments are simulated and all buyers and events are made up.

**Status: early scaffold.** Only the seat hold rule and the first database table exist.

## Milestones

| # | Milestone | Hours (estimate) |
|---|---|---|
| 1 | Seat inventory and timed holds | 4 |
| 2 | Checkout, simulated payments and refunds | 4 |
| 3 | Live seat map over WebSockets | 4 |
| 4 | Load generator and performance work | 4 |
| 5 | Waiting room queue and group seating | 4 |
| 6 | Crash tests and audit log replay | 4 |
| 7 | Box office screens and browser tests | 4 |

## Done when

- 10,000 simulated buyers go after 2,000 seats with zero double sales.
- Holds expire on time and p99 response stays under 100 ms.
- Killing the server during checkout loses no paid order and leaves no seat stuck.
- Replaying the audit log rebuilds the same final state.

## Run

```
npm test
```
