## Direction

Each field is a mask and a shift: `(word & MODE) >> 4`. First check everything that makes the word invalid, and only then write to `*out`.

## Key idea

`constexpr uint16_t MODE = 0b0000'0000'1111'0000;` — the mask reads straight from the bit table. An invalid word: `out == nullptr`, `word & RESERVED`, mode > 9, charge > 100. A compound literal `*out = (Status){ … };` writes all fields at once.

## Near solution

`if (out == nullptr || (word & RESERVED)) return false; unsigned mode = (word & MODE) >> 4, battery = (word & BATTERY) >> 8; if (mode > 9 || battery > 100) return false; *out = (Status){ .armed = (word & ARMED) != 0, … }; return true;`
