## Direction

Collect the candidates in a `std::vector<std::pair<long long, int>>` — a pair "squared distance, id".

## Key idea

Pairs compare lexicographically: the first element first, on a tie the second. So `std::sort` without a comparator already gives "by distance, then by id".

## Near solution

`if (d2 <= max_range * max_range) candidates.emplace_back(d2, t.id);` then `std::sort(candidates.begin(), candidates.end());` and the first `k` second elements.
