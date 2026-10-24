Two loops, and the C standard holds: initialized variables have their values, the rest are zero. Without zeroing `.bss` the program works while RAM happens to be zero and fails after a power cycle.
