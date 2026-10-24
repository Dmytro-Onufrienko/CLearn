---
title: "Дерево пошуку"
---

Заголовок `tree.h` (його не змінюй) оголошує непрозоре дерево ID датчиків:

```c
typedef struct Tree Tree;

Tree *tree_new(void);
bool tree_insert(Tree *t, int key);          /* false if the key is already there or out of memory */
bool tree_contains(const Tree *t, int key);
size_t tree_height(const Tree *t);           /* in nodes: empty 0, one node 1 */
void tree_free(Tree *t);
```

У `tree.c` реалізуй двійкове дерево пошуку. Ключі надходять у випадковому порядку (до 10⁶ операцій), тож висота —
O(log n), і кожна операція — O(log n) у середньому.

Прихована програма виконує `I k`, `F k`, `H` і друкує результати.

```
6
I 5
I 3
I 8
I 3
F 8
H
```

Відповідь:

```
added
added
added
exists
yes
2
```
