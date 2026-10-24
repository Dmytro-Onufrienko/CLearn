## Direction

`x << 16` for `|x| ≤ 10000` fits in `int32_t` (up to 6.6·10⁸), and its difference from `y` (up to 1.3·10⁹) does too.

## Key idea

But the product of the difference and `alpha` (up to 65536) reaches 8.6·10¹³: multiply in `int64_t`.

## Near solution

`int32_t y = x[0] * 65536; for (size_t i = 1; i < n; i++) y += (int32_t)(((int64_t)(x[i] * 65536 - y) * alpha) >> 16); return y;`
