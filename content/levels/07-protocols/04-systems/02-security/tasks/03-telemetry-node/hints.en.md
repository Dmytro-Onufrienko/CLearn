## Direction

Assemble the level's ready parts: reception in an interrupt into a ring buffer (topic 1), reading the LM75 (topic 4), a counter against replay (topic 10). Only the line parsing is new.

## Key idea

The order of checks for a line: `$` at the start → a `*` with exactly two hex digits after it → the XOR matches → three comma-separated fields, `CMD`, a numeric `seq` → only then the replay check and execution.

## Near solution

An answer: `static void reply(const char *body) { uint8_t cs = 0; for (const char *p = body; *p; p++) cs ^= (uint8_t)*p; printf("$%s*%02X\n", body, cs); }` — build the body with `snprintf`.
