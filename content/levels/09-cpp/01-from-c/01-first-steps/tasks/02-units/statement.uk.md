---
title: "Одиниці виміру"
---

Висота в американських картах — у футах, у польотному контролері — у метрах. Плутанина одиниць уже губила
літальні апарати, тому кожна одиниця — окремий тип (заголовок `units.hpp`, його не змінюй):

```cpp
struct Meters { double value; };
struct Feet { double value; };

Meters convert(Feet f);
Feet convert(Meters m);
void clamp(Meters &altitude, Meters low, Meters high);
```

Напиши у `units.cpp` два перевантаження `convert` (1 фут = 0,3048 м) і `clamp`, що **змінює** висоту, передану за
посиланням, так, щоб вона лежала в межах `[low, high]`.

Прихована програма виконує команди `ft X`, `m X` і `clamp X LOW HIGH`.

```
ft 1000
clamp 150 0 120
```

Відповідь:

```
1000 ft = 304.80 m
clamped: 120.00 m
```
