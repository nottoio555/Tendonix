#include <stdio.h>
#include <stdlib.h>

int main() {
    char data[12] = {'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'};
    int next[12] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, -1};
    int prev[12] = {-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    int first = 0;
    int last = 11;

    while (1) {
        char input;
        printf("Input 1 character Data[A to L] (or 'Q' to Exit): ");
        scanf(" %c", &input);

        if (input == 'Q' || input == 'q') {
            printf("Exiting program.\n");
            break;
        }

        int index = -1;
        for (int i = 0; i < 12; i++) {
            if (data[i] == input) {
                index = i;
                break;
            }
        }

        if (index == -1) {
            printf("Invalid input. Please try again.\n");
            continue;
        }

        printf("Forward:\n");
        int id = index;
        while (id != -1) {
            printf("%c, %d\n", data[id], id);
            id = next[id];
        }

        printf("\nBackward:\n");
        id = index;
        while (id != -1) {
            printf("%c, %d\n", data[id], id);
            id = prev[id];
        }
    }

    return 0;
}