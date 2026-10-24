#ifndef PROCINFO_H
#define PROCINFO_H

long mem_total_kb(void);       /* MemTotal from /proc/meminfo, -1 on an error */
double uptime_seconds(void);   /* the first number in /proc/uptime, -1 on an error */
char process_state(int pid);   /* the state letter from /proc/<pid>/stat, '?' if there is no such process */

#endif
