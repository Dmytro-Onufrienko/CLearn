Waiting for `TXE` before every byte is the simplest UART driver. It blocks the processor while sending; later in this level the same output goes through DMA, without the processor.
