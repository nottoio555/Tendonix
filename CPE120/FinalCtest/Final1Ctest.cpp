#include <stdio.h> #include <stdlib.h>
int main() 
{   int X[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int r, o;

    for (r = 0; r <= 1; r++) {
        for (o = 0; o <= 2; o++) {
            printf("X[%d][%d] = %d\n", r, o, X[r][o]);
        }
    }
}