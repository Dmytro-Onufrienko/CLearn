## Напрям

Стек — масив `const TreeNode *stack[...]` і індекс вершини. Поклади корінь; поки стек не порожній — зніми вузол, додай ключ, поклади нащадків.

## Ключова ідея

Якщо класти **правого, потім лівого** і першим обробляти лівого, у стеку одночасно не більше одного відкладеного вузла на рівень — тобто не більше `висота + 1`.

## Майже рішення

`const TreeNode *stack[WALK_MAX_HEIGHT + 1]; size_t top = 0; if (root) stack[top++] = root; while (top) { const TreeNode *n = stack[--top]; sum += n->key; if (n->right) stack[top++] = n->right; if (n->left) stack[top++] = n->left; }`
