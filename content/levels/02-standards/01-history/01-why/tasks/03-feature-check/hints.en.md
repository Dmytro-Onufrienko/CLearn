## Direction

The table in the statement is pairs "name → version where the feature appears". Keep it as an array of structs.

## Key idea

Find the name with `strcmp`; the feature is there when `version >= since`. Equality counts too: `199901` is already C99.

## Near solution

A loop over the array: `if (strcmp(FEATURES[i].name, feature) == 0) return version >= FEATURES[i].since;`, after the loop `return -1;`.
