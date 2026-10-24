## Direction

Build the starter: `_Static_assert` shows the size is not 12. Look where the compiler inserts empty bytes.

## Key idea

Every field is aligned to its size. In the table's order every field already sits at an aligned address — there are no gaps.

## Near solution

Fields in the table's order and `_Static_assert(offsetof(TelemetryPacket, timestamp) == 4, "timestamp offset");` for each field.
