#include <stdio.h>
#include <math.h>

#define MAX 10

int stack[MAX];
int top = -1;

void push(int value) {
    if (top < MAX - 1) {
        top++;
        stack[top] = value;
        printf("Push to Stack[%d] = %d\n", top, value);
    } else {
        printf("Error\n");
    }
}

int pop() {
    if (top >= 0) {
        int value = stack[top];
        top--;
        return value;
    } else {
        return -1;
    }
}

int main() {
    int num, popCount;
    
    printf("Input integer Numbers(0-255): ");
    scanf("%d", &num);

    if (num < 0 || num > 255) {
        printf("Invalid input! Please enter a number between 0 and 255.\n");
        return 1;
    }

    int temp = num;
    while (temp > 0) {
        push(temp % 2);
        temp /= 2;
    }

    printf("\nStack before pop:\n");
    for (int i = top; i >= 0; i--) {
        printf("Stack[%d] = %d\n", i, stack[i]);
    }

    printf("\nEnter how many times to pop: ");
    scanf("%d", &popCount);

    if (popCount > top + 1) {
        popCount = top + 1; 
    }

    int poppedValues[MAX];  

    printf("\nPop values (top %d positions):\n", popCount);
    for (int i = 0; i < popCount; i++) {
        poppedValues[i] = pop();
        printf("Pop Stack[%d] = %d\n", top + 1, poppedValues[i]); // แสดงค่าทุกตำแหน่ง
    }

    // show array binary
    printf("\nBinary result from pop: ");
    for (int i = 0; i < popCount; i++) {
        printf("%d", poppedValues[i]);
    }

	// show to int
    int decimalValue = 0;
    for (int i = 0; i < popCount; i++) {
        decimalValue = decimalValue * 10 + poppedValues[i];
    }

    printf("\nValue = %d\n", decimalValue);

    return 0;
}
