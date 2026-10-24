## Напрям

Ланцюжок `if` або `switch` за точними значеннями.

## Ключова ідея

Порівнюй на рівність, а не «більше або дорівнює»: значення між відомими — `unknown`.

## Майже рішення

`switch (version) { case 0: return "C89"; case 199409: return "C95"; … default: return "unknown"; }` — `long` у `switch` дозволений.
