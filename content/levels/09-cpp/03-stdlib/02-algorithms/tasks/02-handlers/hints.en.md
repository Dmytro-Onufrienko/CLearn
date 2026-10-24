## Direction

`on`: `handlers_.emplace_back(std::string(type), std::move(handler));` — the `std::function` is moved, not copied.

## Key idea

`dispatch` does not stop at the first match: walk the whole vector and call every handler with the right type.

## Near solution

`for (const auto &[t, handler] : handlers_) if (t == type) { handler(payload); ++called; }` — a `std::string` compares with a `string_view` directly.
