---
title: "Build passport"
---

## What to do

A CI log holds compiler command lines. For each build, determine which standard it uses, whether GNU extensions are on
and whether `-pedantic` is present. GCC's rules are:

- `-std=<name>` sets the standard; if there are several, the **last** one wins;
- `-ansi` is the same as `-std=c89` and also wins if it comes last;
- with neither, the default standard applies — `gnu17`;
- `-pedantic` or `-Wpedantic` turns on warnings for everything outside the standard; other flags do not affect the
  result.

Standard names: `c89`, `c90`, `c99`, `c11`, `c17`, `c18`, `c23` and the same with the prefix `gnu` instead of `c`
(`gnu99`, `gnu18`…). `c18` is C17, `c90` is C89.

## Input

The first line is the number of builds n (1 ≤ n ≤ 10⁵). Then n lines: the number of flags k (0 ≤ k ≤ 20) and k flags
without spaces, each up to 63 characters.

## Output

For each build, a line `<standard> <gnu|iso> pedantic=<yes|no>`, where the standard is `C89`, `C99`, `C11`, `C17` or
`C23`. If the name in the last `-std=` is unknown, the line `error: unknown standard <name>`.

## Example explained

The first build has `-std=c99`, then `-std=gnu11` — the last one wins, that is C11 with GNU extensions; `-pedantic` is
there. The second build has no `-std=` — the default `gnu17`.

## Edge cases

A build without flags, `-ansi` before and after `-std=`, `c18` and `c90`, `-Wpedantic`, an unknown name (`-std=c20`),
a known name after an unknown one.
