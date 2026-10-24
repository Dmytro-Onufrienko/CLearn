---
title: "A result instead of an error code"
---

Parsing a packet returns not −1 but the **reason** for the error. `result.hpp` (do not change it) is a small
`Result<T, E>` with the interface of C++23 `std::expected`: a `Result<Packet, Error>` is made from a `Packet`
(success) or with `Result<…>::fail(Error::…)`. The header `packet.hpp` (do not change it):

```cpp
enum class Error { TooShort, BadHeader, BadLength, BadChecksum };

struct Packet {
    std::uint8_t type;
    std::uint8_t len;
    std::array<std::uint8_t, 16> payload;
};

Result<Packet, Error> parse_packet(std::span<const std::uint8_t> bytes);
```

A packet: `0xFE`, `len`, `type`, `len` data bytes, checksum = (`len` + `type` + all data) mod 256. Check **in this
order**:

1. fewer than 4 bytes — `TooShort`;
2. the first byte is not `0xFE` — `BadHeader`;
3. `len > 16` or the size is not `len + 4` — `BadLength`;
4. the sum does not match — `BadChecksum`;
5. otherwise — the packet.

Every input line is the bytes of a packet in hex.

```
fe 02 21 10 20 53
fe 01
aa 00 01 01
fe 03 05 01 02 03 00
```

Answer:

```
ok type 0x21 len 2 [10 20]
error too-short
error bad-header
error bad-checksum
```
