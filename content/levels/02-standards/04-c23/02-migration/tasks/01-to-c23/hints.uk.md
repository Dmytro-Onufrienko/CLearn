## Напрям

Збери з C23 і прочитай помилки: власний `typedef` для `bool` і визначення функції в стилі K&R.

## Ключова ідея

`bool` бери з `<stdbool.h>` лише до C23: `#if __STDC_VERSION__ < 202311L`. Визначення функції перепиши з типами в дужках.

## Майже рішення

Прибери `typedef int bool;` і `#define true/false`, додай умовне `#include <stdbool.h>`, напиши `static bool in_range(int v, int lo, int hi)`.
