#include <stdio.h>
#include <stdlib.h> 

int compare(const void *a, const void *b) {
    return (*(int*)a - *(int*)b); 
}

int main() {
    int n, new_element;

    int arr[] = {10, 20, 30, 40, 50};
    int size = sizeof(arr) / sizeof(arr[0]);  

    printf("Enter a new number to insert: ");
    scanf("%d", &new_element);

    arr[size] = new_element;
    size++;  

    qsort(arr, size, sizeof(int), compare);

    printf("Sorted array after insertion:\n");
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");

    return 0;
}
