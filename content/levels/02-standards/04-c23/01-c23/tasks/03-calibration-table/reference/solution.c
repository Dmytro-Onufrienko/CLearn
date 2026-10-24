constexpr int STEP = 512;
constexpr int POINTS = 9;

static const int TABLE[POINTS] = { -400, -210, -80, 30, 140, 260, 400, 580, 850 };
static_assert(sizeof TABLE / sizeof TABLE[0] == POINTS);

int calibrate(int raw) {
    int i = raw / STEP;
    int d = raw - i * STEP;
    return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * d / STEP;
}
