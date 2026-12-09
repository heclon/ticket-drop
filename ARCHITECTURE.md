# Architecture

Planned design. Only `src/holds.ts` and `db/migrations` exist today.

```
browser seat map <--WebSocket--> API --> PostgreSQL (seats, orders, audit log)
load generator ----------------> API --> Redis (waiting room, fan out)
                                  |
                          simulated payments
```

- PostgreSQL is the only source of truth for who owns a seat.
- Redis can be lost without selling a seat twice.
