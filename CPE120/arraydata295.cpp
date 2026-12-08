#include <stdio.h>

#define MAX_SIZE 100

// show array
void printArray(int arr[], int size) {
    printf("Array contents: ");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

// insert item to array
int insert(int arr[], int size, int num) {
    if (size >= MAX_SIZE) {
        printf("Array is full! Cannot insert.\n");
        return size;
    }
    // position array sorted
    int i = size - 1;
    while (i >= 0 && arr[i] > num) {
        arr[i + 1] = arr[i];  
        i--;
    }
    arr[i + 1] = num;  // Insert the new number
    size++;
    return size;
}

//  remove item array
int removeNumber(int arr[], int size, int num) {
    int i, found = 0;
    for (i = 0; i < size; i++) {
        if (arr[i] == num) {
            found = 1;
            
            for (int j = i; j < size - 1; j++) {
                arr[j] = arr[j + 1];
            }
            size--;
            break;
        }
    }
    if (!found) {
        printf("Number not found in the array.\n");
    }
    return size;
}

int main() {
    int arr[MAX_SIZE] = {12, 18, 24, 31, 38, 46, 52, 68, 87, 91};
    int size = 10;  // size of the array
    int choice, number;

    while (1) {
        printf("\nChoose option to manage array data\n");
        printf("1. Add data\n");
        printf("2. Remove data\n");
        printf("3. Exit program\n");
        printf("Choose an option: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Enter the item you want to add: ");
                scanf("%d", &number);
                size = insert(arr, size, number);  // Insert the number
                printArray(arr, size);  // updated array
                break;
            case 2:
                printf("Enter the you want to remove: ");
                scanf("%d", &number);
                size = removeNumber(arr, size, number);  // Remove the number
                printArray(arr, size);  // updated array
                break;
            case 3:
                printf("Exiting program.\n");
                return 0;
            default:
                printf("Invalid option. Please try again.\n");
        }
    }

    return 0;
}
