## Direction

Two indices: skip spaces, remember the start of the word, walk to the next space; `line.substr(start, i - start)` is a window without a copy.

## Key idea

Several spaces in a row give "empty words" if you just cut at every space. Add a word only if `i > start`.

## Near solution

`auto [end, ec] = std::from_chars(w.data(), w.data() + w.size(), value); if (ec != std::errc{} || end != w.data() + w.size()) return false;`
