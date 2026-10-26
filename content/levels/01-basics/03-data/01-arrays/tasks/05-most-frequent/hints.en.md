## Direction

Make an array `int count[100]` filled with zeros, and for every level read increase its counter.

## Key idea

Then walk the counters from 0 to 99 and remember the level with the largest value. A strict `>` keeps the first (smaller) level among equals; `>=` would move to the last one.

## Near solution

`int count[100] = {0}; … count[x]++; … if (count[v] > count[best]) best = v;`
