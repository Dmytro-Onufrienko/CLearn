Field accessors with a computed shift are the basis of any driver library (ST's LL drivers are written this way). The `& 0xF` on the value protects neighbouring fields from a too-large argument.
