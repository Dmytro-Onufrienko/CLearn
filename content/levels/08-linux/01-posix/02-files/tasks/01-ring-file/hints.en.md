## Direction

Build the record in a 32-byte array (`= { 0 }` gives zeros in the tail) and write it in one call.

## Key idea

The position is `(off_t)(seq % capacity) * 32`. `pwrite(fd, rec, 32, offset)` writes at an offset without changing the file position.

## Near solution

`for (i = 0; i < 4; i++) rec[i] = seq >> (8 * i); memcpy(rec + 4, msg, min(strlen(msg), 28)); pwrite(fd, rec, 32, offset);`
