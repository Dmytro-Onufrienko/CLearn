## Direction

Include `<stdint.h>` and print the constants, one pair per line.

## Key idea

N bits give 2ᴺ values and counting starts at 0, so an unsigned type's maximum is 2ᴺ − 1. The constants already account for that.

## Near solution

`printf("uint8_t 0 %d\n", UINT8_MAX);` … `printf("int32_t %d %d\n", INT32_MIN, INT32_MAX);`
