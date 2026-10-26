---
title: "Append a record"
---

## What to do

The flight log must not be rewritten: every new record is appended to the end of the file. Write a function
`append_record` that opens the file `path`, appends the line `t alt` (two numbers separated by a space) and closes the
file. Return 0, or −1 if the file could not be opened.

## What is given

```c
int append_record(const char *path, int t, int alt);
```

A hidden program creates the file with the first line `# flight`, calls your function for every record, prints the
results of the calls and then the whole file. You do not read anything from the keyboard.

## Input

The hidden program reads the first line — the path to the file and the number of records q (1 ≤ q ≤ 100), then q
lines of two integers t and alt (from 0 to 10⁵). The path may lead into a folder that does not exist: then the file
does not open.

## Output

The first line is the results of the q calls separated by spaces. Then the file's contents line by line, or `no file`
if there is no file.

## Example explained

The three calls returned 0 each. The file started with `# flight`, and every call appended its line after the earlier
ones: `0 100`, `1 105`, `2 110`.

## Edge cases

A path into a missing folder (all results −1 and `no file`), a single record. Mode `"w"` erases the file on every
open: only the last record would remain.
