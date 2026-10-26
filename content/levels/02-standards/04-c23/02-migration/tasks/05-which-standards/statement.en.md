---
title: "Which standards will build it"
---

## What to do

Before upgrading the compiler, a team lists the constructs found in each project and wants to know with which `-std=`
values a modern compiler will build the project at all. Some constructs appeared later (older standards lack them),
others were removed (newer standards lack them):

| Construct | Standards that accept it |
|---|---|
| `line-comments`, `mixed-declarations`, `long-long` | c99, c11, c17, c23 |
| `implicit-int`, `implicit-function` | c89 only |
| `kr-definition`, `empty-parens-call`, `bool-identifier` | c89, c99, c11, c17 |
| `gets` | c89, c99 |
| `static-assert`, `generic` | c11, c17, c23 |
| `constexpr`, `typeof`, `nullptr`, `binary-literals`, `empty-initializer` | c23 only |

A project builds with a standard if that standard accepts all of its constructs.

## Input

The first line is the number of projects n (1 ≤ n ≤ 10⁵). Then n lines: the number of constructs k (0 ≤ k ≤ 20) and k
names from the table separated by spaces (they may repeat).

## Output

For each project, the standards from the list `c89 c99 c11 c17 c23` that will build it, separated by spaces in this
order, or `none` if there are none.

## Example explained

The first project has `//` comments (since C99) and a variable named `bool` (until C17): `c99 c11 c17`. The second
combines `gets` (removed in C11) and `_Generic` (added in C11) — no such standard exists: `none`.

## Edge cases

A project without constructs (all five standards), repeated names, constructs that leave only one standard, "old with
new" that has no common standard.
