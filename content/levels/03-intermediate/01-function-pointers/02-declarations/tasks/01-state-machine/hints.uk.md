## Напрям

П'ять `static State` функцій (`idle`, `armed`, …) і оголошення їх наперед: вони посилаються одна на одну.

## Ключова ідея

Стан — це пара (функція, ім'я): `return (State){ armed, "ARMED" };`. «Лишитися» — повернути себе.

## Майже рішення

`static State flying(char e) { if (e == 'L') return (State){ landing, "LANDING" }; if (e == 'E') return (State){ failsafe, "FAILSAFE" }; return (State){ flying, "FLYING" }; }` — так само для решти; не забудь `E` у кожному стані.
