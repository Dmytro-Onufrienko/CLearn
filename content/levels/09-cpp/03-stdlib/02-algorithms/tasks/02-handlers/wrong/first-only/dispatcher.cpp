#include "dispatcher.hpp"

void Dispatcher::on(std::string_view type, Handler handler) {
    handlers_.emplace_back(std::string(type), std::move(handler));
}

int Dispatcher::dispatch(std::string_view type, std::string_view payload) const {
    int called = 0;
    for (const auto &[t, handler] : handlers_) {
        if (t != type) continue;
        handler(payload);
        ++called;
        break;
    }
    return called;
}
