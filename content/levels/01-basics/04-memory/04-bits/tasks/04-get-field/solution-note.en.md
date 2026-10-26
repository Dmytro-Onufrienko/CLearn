`(reg >> shift) & mask` is the standard way to read a register field. The mask can also be moved to the field: `(reg & (mask << shift)) >> shift` gives the same, but it is easier to get wrong.
