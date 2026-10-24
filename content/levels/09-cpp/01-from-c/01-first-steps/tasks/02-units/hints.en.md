## Direction

Two `convert`s with the same name are fine: the parameters have different types, the compiler picks the right one. The result is built like this: `Meters{f.value * 0.3048}`.

## Key idea

`Meters &altitude` is a reference: assigning `altitude = …` changes the caller's variable. Without `&` you would change a copy.

## Near solution

`if (altitude.value < low.value) altitude = low; if (altitude.value > high.value) altitude = high;`
