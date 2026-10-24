## Напрям

`using R = Result<Packet, Error>;` — і далі `return R::fail(Error::TooShort);`. Успіх — просто `return p;`: конструктор `Result(T value)` не `explicit`.

## Ключова ідея

Сума — по байтах з індексами від 1 (`len`) до `len + 2` включно (останній байт даних); контрольна сума — байт `len + 3`. Рахуй в `std::uint8_t` — mod 256 вийде сам.

## Майже рішення

`for (std::size_t i = 1; i < len + 3; i++) sum = static_cast<std::uint8_t>(sum + bytes[i]); if (sum != bytes[len + 3]) return R::fail(Error::BadChecksum);`
