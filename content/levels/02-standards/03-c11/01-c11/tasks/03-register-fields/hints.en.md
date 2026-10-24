## Direction

A bit-field is `uint32_t name : width;`. Fields go from the low bit (on ARM and WebAssembly, with GCC and Clang).

## Key idea

An anonymous structure has no field name: `union { uint32_t raw; struct { … }; }` — and its fields are visible straight from the union.

## Near solution

`struct { uint32_t enable : 1; uint32_t mode : 3; uint32_t prescaler : 8; uint32_t : 20; };` — an unnamed field takes the reserved bits.
