## Direction

An array of records `{ name, count }` in order of first appearance plus a hash table that stores a record's index.

## Key idea

The table size is a power of two of at least 2n: then it is at most half full and probing is short. A slot holds a record index or −1.

## Near solution

FNV-1a hash, linear probing, comparison `strcmp(entries[t[i]].name, word)`. A new callsign is a new record at the end of the array and its index in the free slot.
