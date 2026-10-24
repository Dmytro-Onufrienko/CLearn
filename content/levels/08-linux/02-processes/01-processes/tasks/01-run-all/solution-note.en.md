This is how process supervisors (systemd, supervisord) work: start, wait, decode the status. Code 0 is success, anything else a failure after which the process is restarted.
