A byte-by-byte decoder with explicit state: it can be fed from a ring buffer in any portions. The frame boundary is always unambiguous, so after any error the decoder recovers at the next `END`.
