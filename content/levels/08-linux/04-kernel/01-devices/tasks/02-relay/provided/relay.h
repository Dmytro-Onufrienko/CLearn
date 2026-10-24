#ifndef RELAY_H
#define RELAY_H

/* Runs the telemetry relay on an already bound UDP socket and an already listening TCP socket.
   Returns 0 after SIGTERM, once every client has been sent BYE and closed. */
int relay(int udp_fd, int listen_fd);

#endif
