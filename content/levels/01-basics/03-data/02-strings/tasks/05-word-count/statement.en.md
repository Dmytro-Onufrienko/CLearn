---
title: "How many words in a command"
---

## What to do

The operator types a command by hand and may add extra spaces: at the start, at the end or several in a row between
words. Count how many words the line has. A word is a sequence of characters without spaces.

## Input

One line up to 1 000 000 characters long: Latin letters, digits and spaces. The line may be empty or consist only of
spaces. A line this long is easier to read character by character: `getchar()` returns the next character, and at the
end `'\n'` or `EOF`.

## Output

One integer: the number of words.

## Example explained

In `SET SPEED  40` there are two spaces between `SPEED` and `40`, but there are still three words: `SET`, `SPEED`, `40`.
Counting spaces plus one would give 4.

## Edge cases

The hidden tests include an empty line, a line of spaces only, spaces at the start and at the end, and a single word.
