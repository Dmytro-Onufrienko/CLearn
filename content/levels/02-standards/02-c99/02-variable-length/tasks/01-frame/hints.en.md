## Direction

The block size is the header plus the data: `sizeof(Frame) + len * sizeof(int16_t)`.

## Key idea

`memcpy` counts in bytes: the third argument is `len * sizeof f->data[0]`, not `len`.

## Near solution

`Frame *f = malloc(sizeof *f + len * sizeof f->data[0]); if (!f) return NULL; f->id = id; f->len = len; memcpy(f->data, values, len * sizeof f->data[0]); return f;`
