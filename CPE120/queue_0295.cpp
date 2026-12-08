#include <stdio.h>
#include <stdlib.h>
#define SIZE 10

char queue[SIZE];
int front = -1, rear = -1;

int isEmpty() { return front == -1; }
int isFull() { return (rear + 1) % SIZE == front; }

void enqueue(char value) {
    if (isFull()) {
        printf("Queue is Full!\n");
        return;
    }
    if (isEmpty()) front = rear = 0;
    else rear = (rear + 1) % SIZE;
    queue[rear] = value;
    printf("Enqueued: %c\n", value);
}

void dequeue() {
    if (isEmpty()) {
        printf("Queue is Empty!\n");
        return;
    }
    printf("Dequeued: %c\n", queue[front]);
    queue[front] = ' ';
    if (front == rear) front = rear = -1;
    else front = (front + 1) % SIZE;
}

void displayQueue() {
    for (int i = 0; i < SIZE; i++)
        printf("Q[%d] = %c\n", i, (front != -1 && ((i >= front && i <= rear) || (rear < front && (i >= front || i <= rear)))) ? queue[i] : ' ');
}

int main() {
    for (int i = 0; i < SIZE; i++) queue[i] = ' ';
    char choice, data;

    while (1) {
        printf("\n[E]nqueue / [D]equeue / [Q]uit: ");
        scanf(" %c", &choice);

        if (choice == 'E' || choice == 'e') {
            printf("Input data: ");
            scanf(" %c", &data);
            enqueue(data);
        } else if (choice == 'D' || choice == 'd') {
            dequeue();
        } else if (choice == 'Q' || choice == 'q') {
            printf("Exiting\n");
            break;
        } else {
            printf("Invalid choice\n");
        }

        displayQueue();
            printf("\n-------------------------------------\n");	

    }

    return 0;
}
