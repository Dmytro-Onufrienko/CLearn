## Direction

`static const Handler TABLE[CMD_COUNT] = { … };` — an array of function pointers.

## Key idea

The `enum` order does not match the order of the function list — fill by name: `[CMD_ARM] = cmd_arm`.

## Near solution

`if (code >= CMD_COUNT) return -1; return TABLE[code](arg);`
