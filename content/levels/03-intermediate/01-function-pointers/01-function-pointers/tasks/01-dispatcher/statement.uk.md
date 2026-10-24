---
title: "Диспетчер команд"
---

Заголовок `commands.h` (його не змінюй):

```c
enum command { CMD_STATUS, CMD_ARM, CMD_DISARM, CMD_THROTTLE, CMD_COUNT };

typedef int (*Handler)(int arg);

int cmd_status(int arg);
int cmd_arm(int arg);
int cmd_disarm(int arg);
int cmd_throttle(int arg);

int dispatch(unsigned code, int arg);
```

Обробники вже написано. У `dispatch.c` реалізуй `dispatch`: таблиця `Handler` за кодом команди (без `switch`),
виклик обробника з `arg` і повернення його результату. Для невідомого коду (`code ≥ CMD_COUNT`) — повернути −1, нічого
не викликаючи.

Прихована програма друкує, що зробив обробник, і результат `dispatch`.

```
2
1 0
3 75
```

Відповідь:

```
arm
-> 1
throttle 75
-> 75
```
