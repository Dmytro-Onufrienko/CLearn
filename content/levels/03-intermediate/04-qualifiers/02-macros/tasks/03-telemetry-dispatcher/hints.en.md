## Direction

State: a dynamic array of sensors (registration order), a hash table of indices into that array (open addressing, a power of two, doubled when half full), a ring of alerts with `head` and `count`.

## Key idea

`static enum td_error (*const HANDLERS[])(Dispatcher *, const Packet *) = { on_register, on_reading, on_reset };` and a `p->type < 3` check before the call. Error texts: `#define X(name, text) text,` with `TD_ERRORS(X)`.

## Near solution

A ring with eviction: `if (count < CAP) alerts[(head + count++) % CAP] = a; else { alerts[head] = a; head = (head + 1) % CAP; }`. When growing the hash table, move every index into the new one.
