A table indexed by the key is the fastest "dictionary": O(1) per record, no searching. It works when the
keys are small integers (sensor number, channel number, command code). Two sources of bugs: an uninitialized table
(a local array holds garbage, not zeros) and starting the minimum at 0 instead of the first value. The pointer
`SensorStats *s = &out[id]` saves repeating `out[r[i].sensor]` and keeps the code readable — one level of
dereferencing, as the NASA rules allow.
