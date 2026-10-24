#ifndef UDP_H
#define UDP_H

#define UDP_END 0xFFFFFFFFu   /* the sequence number of the final packet */

typedef struct {
    unsigned received;     /* distinct sequence numbers */
    unsigned duplicates;   /* packets whose number was already seen */
    unsigned reordered;    /* new numbers smaller than the largest seen before them */
    unsigned lost;         /* numbers missing between the smallest and the largest received */
} UdpStats;

/* Receives packets from fd until UDP_END; every packet starts with a 4-byte big-endian sequence number 0..1023. */
void udp_collect(int fd, UdpStats *st);

#endif
