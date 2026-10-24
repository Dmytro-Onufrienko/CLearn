Fields in protocol order and a `_Static_assert` for the size and each offset: if someone ever moves a field, the firmware simply stops building instead of sending corrupted packets.
