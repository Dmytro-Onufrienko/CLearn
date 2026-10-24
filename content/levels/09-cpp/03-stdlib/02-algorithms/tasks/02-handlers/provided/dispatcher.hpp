#pragma once
#include <functional>
#include <string>
#include <string_view>
#include <utility>
#include <vector>

class Dispatcher {
public:
    using Handler = std::function<void(std::string_view payload)>;

    void on(std::string_view type, Handler handler);                       // several handlers per type
    int dispatch(std::string_view type, std::string_view payload) const;   // calls them in order; returns how many

private:
    std::vector<std::pair<std::string, Handler>> handlers_;
};
