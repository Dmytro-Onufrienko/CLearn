Splitting at page boundaries is a mandatory part of any EEPROM or flash driver. Without it a write "works" for short data and silently corrupts the page for long data.
