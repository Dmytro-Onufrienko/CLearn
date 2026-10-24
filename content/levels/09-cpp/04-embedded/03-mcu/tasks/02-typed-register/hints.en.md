## Direction

A mask of `Width` ones is `(1u << Width) - 1u`, shifted by `Offset`. For `Width == 32` — a special case through `?:`; so that even the unused branch has no shift by 32, write `1u << (Width % 32)`.

## Key idea

`set` = clear the field (`reg & ~mask`) + write the new value cut by the mask (`(value << Offset) & mask`). Without clearing, `Output` (01) on top of `Alternate` (10) gives `Analog` (11).

## Near solution

`return (reg & ~mask) | ((value << Offset) & mask);` and `set_mode<Pin>`: `static_assert(Pin < 16); return ModeField<Pin>::set(moder, static_cast<std::uint32_t>(m));`
