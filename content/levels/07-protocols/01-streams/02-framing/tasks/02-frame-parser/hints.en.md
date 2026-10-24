## Direction

`switch (p->state)` with four branches — exactly the table from the statement.

## Key idea

The sum starts from the length: `p->sum = b` in `WAIT_LEN`, then `p->sum = (uint8_t)(p->sum + b)` for each data byte.

## Near solution

Check the length **before** writing data: then `p->data` can never overflow, whatever comes down the line.
