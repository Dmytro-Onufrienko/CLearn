`atomic_exchange` instead of a "read, then clear" pair closes the window in which an event from an interrupt would be lost. Counters need only `relaxed`.
