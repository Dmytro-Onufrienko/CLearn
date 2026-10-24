## Напрям

Два `convert` з однаковим іменем — нормально: параметри різних типів, компілятор вибере потрібний. Результат будується так: `Meters{f.value * 0.3048}`.

## Ключова ідея

`Meters &altitude` — посилання: присвоєння `altitude = …` змінює змінну того, хто викликав. Без `&` ти змінив би копію.

## Майже рішення

`if (altitude.value < low.value) altitude = low; if (altitude.value > high.value) altitude = high;`
