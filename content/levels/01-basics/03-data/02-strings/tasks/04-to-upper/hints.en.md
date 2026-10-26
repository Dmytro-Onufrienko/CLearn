## Direction

Walk the string character by character until you meet `'\0'`.

## Key idea

A character is a number. Lowercase Latin letters go in a row from `'a'` to `'z'`, capitals from `'A'` to `'Z'`, so the difference between them is the same: `'a' - 'A'`. Change only the characters between `'a'` and `'z'` inclusive.

## Near solution

`for (; *s; s++) if (*s >= 'a' && *s <= 'z') *s = *s - 'a' + 'A';`
