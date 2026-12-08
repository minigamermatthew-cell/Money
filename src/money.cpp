// C++ WebAssembly-compatible money-collector module.
#include <cstdint>
#include <string>

extern "C" {
  std::int64_t cpp_collect(std::int64_t balance, std::int64_t amount) {
    constexpr std::int64_t goal = 1000000000000LL;
    if (balance < 0) balance = 0;
    if (amount < 0) amount = 0;
    if (balance > goal - amount) return goal;
    return balance + amount;
  }
}
