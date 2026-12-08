// C WebAssembly-compatible helper module.
#include <stdint.h>

int64_t c_get_goal(void) { return 1000000000000LL; }
int64_t c_collect(int64_t balance, int64_t amount) {
    int64_t goal = c_get_goal();
    if (balance < 0) balance = 0;
    if (amount < 0) amount = 0;
    return balance > goal - amount ? goal : balance + amount;
}
