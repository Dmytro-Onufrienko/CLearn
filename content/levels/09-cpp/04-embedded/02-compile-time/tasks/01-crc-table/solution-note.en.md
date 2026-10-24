256 bytes of table in flash, zero bytes of the code that builds it, and zero microseconds at start-up. And a `static_assert` on the check value means a broken table never gets into the firmware.
