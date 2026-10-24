## Direction

`using R = Result<Packet, Error>;` — and then `return R::fail(Error::TooShort);`. Success is just `return p;`: the `Result(T value)` constructor is not `explicit`.

## Key idea

The sum is over the bytes with indices from 1 (`len`) to `len + 2` inclusive (the last data byte); the checksum is byte `len + 3`. Sum in `std::uint8_t` — mod 256 comes by itself.

## Near solution

`for (std::size_t i = 1; i < len + 3; i++) sum = static_cast<std::uint8_t>(sum + bytes[i]); if (sum != bytes[len + 3]) return R::fail(Error::BadChecksum);`
