## Direction

Copy the five values into a local array and sort it.

## Key idea

For five elements insertion sort is a few comparisons and no extra memory; the result is the middle element `s[2]`.

## Near solution

`for (int i = 1; i < 5; i++) for (int j = i; j > 0 && s[j - 1] > s[j]; j--) swap(s[j], s[j - 1]);` and `return s[2];`
