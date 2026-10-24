Splitting data between threads with no shared variables needs no mutex at all: each writes into its own, and the merge happens after `join`. It is the simplest and fastest kind of parallelism.
