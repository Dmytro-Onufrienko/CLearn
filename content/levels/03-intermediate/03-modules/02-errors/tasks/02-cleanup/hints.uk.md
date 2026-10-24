## Напрям

Оголоси всі ресурси на початку зі значенням `NULL`, а кожну помилку оформлюй як `rc = …; goto cleanup;`.

## Ключова ідея

У мітці `cleanup` звільняй усе у зворотному порядку: `res_close(out); res_free(buf); res_close(in);` — обгортки приймають `NULL`, тож перевірки не потрібні.

## Майже рішення

Розмір: `fseek(in, 0, SEEK_END); long size = ftell(in); fseek(in, 0, SEEK_SET);`. Регістр — `toupper((unsigned char)buf[i])`.
