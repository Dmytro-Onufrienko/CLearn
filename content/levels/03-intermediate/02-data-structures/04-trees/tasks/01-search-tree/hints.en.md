## Direction

`struct Tree { struct node *root; };` and a separate node structure with `left` and `right`.

## Key idea

Insertion and lookup are a loop down from the root with a pointer to a pointer: `struct node **link = &t->root; while (*link) link = key < (*link)->key ? &(*link)->left : &(*link)->right;`.

## Near solution

Height is the recursion `1 + max(h(left), h(right))`, empty is 0. Freeing is a post-order walk: subtrees first, then the node.
