## Напрям

Прохід по `r->value`, а `r->id[i]` читай лише для відібраних.

## Ключова ідея

`|value|` для `INT32_MIN` не вміщається в `int32_t` — порівнюй без модуля: `v > limit || v < -limit`.

## Майже рішення

`size_t k = 0; for (size_t i = 0; i < r->n; i++) { int32_t v = r->value[i]; if (v > limit || v < -limit) out[k++] = r->id[i]; } return k;`
