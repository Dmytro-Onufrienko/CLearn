## Direction

Keep two indices: `i` in `a`, `j` in `b`. The smallest element not taken yet is `a[i]` or `b[j]`.

## Key idea

While both logs have elements, copy the smaller one and advance its index. After the loop one log may
still have a tail — copy it too.

## Near solution

`while (i < n && j < m) out[k++] = a[i] <= b[j] ? a[i++] : b[j++]; while (i < n) out[k++] = a[i++]; while (j < m) out[k++] = b[j++];`
