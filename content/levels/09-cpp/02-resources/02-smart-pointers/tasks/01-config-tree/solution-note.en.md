A tree of `unique_ptr`s is the rule of zero in action: `Node` has no destructor and no `delete`, yet the whole tree is released when the root goes out of scope.
