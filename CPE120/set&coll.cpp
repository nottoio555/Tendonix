#include <stdio.h>

#define MAX_SIZE 100

int main() {
    int set[MAX_SIZE], collection[MAX_SIZE];
    int setSize = 0, collectionSize = 0;
    int choice, setvalue, collvalue , exists, i;
    
    
    while (1) {
    	printf("\nValue in Set: ");
                for (i = 0; i < setSize; i++) printf("%d ", set[i]);
                printf("\nValue in Collection: ");
                for (i = 0; i < collectionSize; i++) printf("%d ", collection[i]);
                printf("\n-----------------------------------------------\n");
        printf("\n1. Add to Set\n2. Add to Collection\n3. Exit\nChoice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
            	printf("Enter value to set: ");
                scanf("%d", &setvalue);
                break;
            case 2:
                printf("Enter value to collection: ");
                scanf("%d", &collvalue);
                break;
        }

        switch (choice) {
            case 1:
                exists = 0;
                for (i = 0; i < setSize; i++) {
                    if (set[i] == setvalue) {   //เช็คค่าซ้ำ ถ้าซ้ำไป While (1)
                        exists = 1;
                        break;
                    }
                }
                if (!exists) {
                    set[setSize++] = setvalue; 
                }
                break;

            case 2:
                collection[collectionSize++] = collvalue;
                break;

            

            case 3:
                return 0;

            default:
                printf("Invalid choice! Please select again.\n");
        }
    }

    return 0;
}
