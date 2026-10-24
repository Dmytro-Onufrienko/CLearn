One loop around `poll` is the architecture of nginx, Redis, MAVProxy and most ground stations: thousands of connections without a single thread and without races.
