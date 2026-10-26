#include <stdio.h>
#include <stdlib.h>

static int floor_div(int a, int b) {
    int q = a / b;
    if (a % b != 0 && (a < 0) != (b < 0)) q--;
    return q;
}

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2 || rows < 2 || cols < 2) return 1;
    int (*h)[cols] = malloc((size_t)rows * sizeof *h);
    if (!h) return 1;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            if (scanf("%d", &h[i][j]) != 1) return 1;
    for (int i = 0; i + 1 < rows; i += 2) {
        for (int j = 0; j + 1 < cols; j += 2) {
            int sum = ((int *)h)[j * rows + i] + ((int *)h)[j * rows + i + 1] + ((int *)h)[(j + 1) * rows + i] + ((int *)h)[(j + 1) * rows + i + 1];
            printf(j ? " %d" : "%d", floor_div(sum, 4));
        }
        printf("\n");
    }
    free(h);
    return 0;
}
