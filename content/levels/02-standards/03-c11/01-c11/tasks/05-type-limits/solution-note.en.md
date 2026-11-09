`_Generic` sees the real type of the expression after all conversions, so `u8 + 1` is an `int`: small types are promoted to `int` in arithmetic. That is not a bug in the macro but a reminder to cast the result of `uint8_t + 1` back explicitly if you need the limits of `uint8_t`. The types `int8_t` … `uint64_t` are `typedef`s, so there are no separate branches for them and there cannot be.


Which basic type stands behind `int64_t` depends on the platform (`long long` on wasm32 and 32-bit ARM, `long` on 64-bit Linux), so a `_Generic` that lists only some of the basic types compiles on one machine and fails on another. List all of them.
