## Direction

Writing a field takes two steps: clear its old bits, then write the new ones. Leave the rest of the register alone.

## Key idea

The field mask in place is `mask << shift`, where `mask = (1u << width) - 1u`. Clearing is `& ~`, writing is `|`. Trim the value with the mask first.

## Near solution

`return (reg & ~(mask << shift)) | ((value & mask) << shift);`
