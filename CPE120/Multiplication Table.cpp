#include <stdio.h>

#define SIZE 12  

int main() {
    int multiplicationTable[SIZE][SIZE];

    for (int i = 0; i < SIZE; i++) {
        for (int j = 0; j < SIZE; j++) {
            multiplicationTable[i][j] = (i + 2) * (j + 1);  
        }
    }

    printf("Multiplication Table (2-12):\n");
    for (int i = 0; i < SIZE; i++) {
        for (int j = 0; j < SIZE; j++) {
            printf("%2d ", multiplicationTable[i][j]);  
        }
        printf("\n"); 
    }

    return 0;
}
