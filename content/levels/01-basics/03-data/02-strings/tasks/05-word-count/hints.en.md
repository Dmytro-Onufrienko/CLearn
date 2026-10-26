## Direction

Count not the spaces but the starts of words: the moment a non-space comes after a space (or at the very beginning).

## Key idea

Keep a flag "I am inside a word". A space resets it to 0; a non-space while the flag is 0 is the start of a new word: counter +1, flag 1.

## Near solution

`while ((c = getchar()) != EOF && c != '\n') { if (c == ' ') in = 0; else if (!in) { in = 1; words++; } }`
