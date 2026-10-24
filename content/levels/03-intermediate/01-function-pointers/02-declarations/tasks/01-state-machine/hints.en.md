## Direction

Five `static State` functions (`idle`, `armed`, …) declared up front: they refer to each other.

## Key idea

A state is a pair (function, name): `return (State){ armed, "ARMED" };`. "Stay" means returning yourself.

## Near solution

`static State flying(char e) { if (e == 'L') return (State){ landing, "LANDING" }; if (e == 'E') return (State){ failsafe, "FAILSAFE" }; return (State){ flying, "FLYING" }; }` — the same for the rest; do not forget `E` in each state.
