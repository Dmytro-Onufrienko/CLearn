---
title: "Таблиця кодів помилок"
---

У заголовку `errors.h` опиши коди помилок **одним** X-макросом і згенеруй з нього:

- `enum error` з іменами `ERR_OK`, `ERR_TIMEOUT`, `ERR_CRC`, `ERR_RANGE`, `ERR_BUSY` (саме в такому порядку) і
  `ERR_COUNT` у кінці;
- `const char *error_name(int code)` — ім'я константи рядком (`"ERR_CRC"`);
- `const char *error_text(int code)` — опис.

| Код | Опис |
|---|---|
| `ERR_OK` | `ok` |
| `ERR_TIMEOUT` | `no reply from the device` |
| `ERR_CRC` | `checksum mismatch` |
| `ERR_RANGE` | `value out of range` |
| `ERR_BUSY` | `bus is busy` |

Для невідомого коду: ім'я `ERR_UNKNOWN`, опис `unknown error`. Функції — `static inline` у заголовку.

```
2
0
2
```

Відповідь:

```
5 codes
0 ERR_OK: ok
2 ERR_CRC: checksum mismatch
```
