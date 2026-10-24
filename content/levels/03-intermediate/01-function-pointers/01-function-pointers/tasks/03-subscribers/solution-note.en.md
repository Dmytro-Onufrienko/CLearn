A fixed-size static array of handlers is the typical event mechanism in firmware: no heap, predictable time. The call order often matters (logging before reacting), so it is preserved.
