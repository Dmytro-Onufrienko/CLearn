constexpr int STEP = 512;
constexpr int POINTS = 9;

static const int TABLE[POINTS] = { -400, -210, -80, 30, 140, 260, 400, 580, 850 };

int calibrate(int raw) {
    return TABLE[raw / STEP];
}
