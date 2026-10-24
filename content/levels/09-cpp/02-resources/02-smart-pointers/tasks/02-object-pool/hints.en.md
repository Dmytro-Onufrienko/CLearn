## Direction

The free list is a singly linked list of indices in the `next_` array: `free_head_` points at the first free slot, `next_[i]` at the one after `i`.

## Key idea

`acquire` pops the list head (`i = free_head_; free_head_ = next_[i];`), `release` pushes the slot back at the head (`next_[i] = free_head_; free_head_ = i;`) — both O(1), no searching.

## Near solution

The constructor: `for (int i = 0; i < capacity; i++) next_[i] = i + 1 < capacity ? i + 1 : -1;` with `free_head_ = 0`, `in_use_ = 0` in the initialiser list.
