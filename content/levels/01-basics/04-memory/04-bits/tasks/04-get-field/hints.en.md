## Direction

Two steps: first move the field into the lowest bits, then cut off everything above it.

## Key idea

A mask of `width` ones is `(1u << width) - 1u`. Shift before masking, or the mask cuts the wrong bits.

## Near solution

`return (reg >> shift) & ((1u << width) - 1u);`
