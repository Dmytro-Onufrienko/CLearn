#ifndef INTERVALS_H
#define INTERVALS_H

typedef struct {
    int start, end;   /* seconds, start <= end, both inclusive */
} Interval;

int merge_intervals(Interval a[], int n);

#endif
