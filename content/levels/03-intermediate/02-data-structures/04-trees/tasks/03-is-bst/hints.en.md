## Direction

Comparing only with the parent is not enough: every key must lie within the limits set by **all** ancestors.

## Key idea

Pass the limits down the recursion: for the left subtree the upper limit is the current key, for the right one the lower.

## Near solution

Limits as pointers to nodes (`NULL` for no limit) avoid the `INT_MIN`/`INT_MAX` problem: `check(n->left, lo, n) && check(n->right, n, hi)`.
