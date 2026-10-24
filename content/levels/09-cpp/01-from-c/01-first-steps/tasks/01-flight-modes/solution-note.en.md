`enum class` with a `switch` without `default` gives one more benefit: add a new mode and the compiler (`-Wswitch`) points at every `switch` where it was forgotten.
