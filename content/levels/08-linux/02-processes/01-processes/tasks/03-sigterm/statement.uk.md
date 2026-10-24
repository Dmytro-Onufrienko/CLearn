---
title: "Коректне завершення"
---

Перед вимкненням бортового комп'ютера система надсилає процесам `SIGTERM`: треба зберегти стан і вийти, а не впасти
посеред запису. Заголовок `sig.h` (його не змінюй):

```c
void install_handlers(void);
bool should_stop(void);
```

- `install_handlers` встановлює через `sigaction` обробник `SIGTERM`, що лише виставляє прапорець типу
  `volatile sig_atomic_t`;
- `should_stop` повертає, чи прийшов сигнал.

Прихована програма працює в циклі, поки `should_stop()` не стане істинним; дочірній процес надсилає їй `SIGTERM` через
50 мс.

Відповідь:

```
SIGTERM received, state saved, worked before it
```
