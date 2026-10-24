The interrupt only moves the byte into the buffer — a few cycles. Parsing and printing happen in the main loop, and no byte is lost however long a line takes to process.
