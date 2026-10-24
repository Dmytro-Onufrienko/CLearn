## Напрям

Маска з `Width` одиниць — `(1u << Width) - 1u`, зсунута на `Offset`. Для `Width == 32` — окремий випадок через `?:`; щоб і невикористана гілка не мала зсуву на 32, пиши `1u << (Width % 32)`.

## Ключова ідея

`set` = очистити поле (`reg & ~mask`) + записати нове значення, обрізане маскою (`(value << Offset) & mask`). Без очищення `Output` (01) поверх `Alternate` (10) дасть `Analog` (11).

## Майже рішення

`return (reg & ~mask) | ((value << Offset) & mask);` і `set_mode<Pin>`: `static_assert(Pin < 16); return ModeField<Pin>::set(moder, static_cast<std::uint32_t>(m));`
