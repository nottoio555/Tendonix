#include <stdio.h>
#define MAX_SIZE 100

int main() {
    int set[MAX_SIZE], collection[MAX_SIZE];
    int setSize = 0, collectionSize = 0;
    int choice, setvalue, collectionvalue , exists, i , choiceAddRemove , choiceAdd , choiceRemove;
    
    while (1) {
    	printf("\n ---UPDATE VALUE--- \n");
		printf("\nValue in Set: ");
                for (i = 0; i < setSize; i++) printf("%d ", set[i]);
                printf("\nValue in Collection: ");
                for (i = 0; i < collectionSize; i++) printf("%d ", collection[i]);
                printf("\n-----------------------------------------------\n");
                
        printf(" \n---Enter Your Choice Add & Remove Data---\n ");
        printf("\n1. Add Data\n2. Remove Data\n3. Exit\nChoice: ");
        scanf("%d", &choiceAddRemove);
        
        switch (choiceAddRemove) {
            case 1:
            	printf(" \n---Add Data to Set & Collection---\n ");
            	printf("\n1. Add to Set\n2. Add to Collection\n3. Exit\nChoice: ");
        scanf("%d", &choiceAdd);
                break;
            case 2:
            	printf(" \n---Remove Data form Set & Collection---\n ");
                printf("\n1. Remove form Set\n2. Remove form Collection\n3. Exit\nChoice: ");
        scanf("%d", &choiceRemove);
                break;
            case 3 :	
            	printf("Exit Program");
                return 0;

        }

	switch (choiceAddRemove) {
		case 1 : 
		switch (choiceAdd) {
            case 1:
            	printf("\nEnter value to Add set: ");
                scanf("%d", &setvalue);
                break;
            case 2:
                printf("\nEnter value to Add collection: ");
                scanf("%d", &collectionvalue);
                break;
            }
        case 2 :
        switch (choiceRemove) {
            case 1:
            	printf("\nEnter value to Remove set: ");
                scanf("%d", &setvalue);
                break;
            case 2:
                printf("\nEnter value to Remove collection: ");
                scanf("%d", &collectionvalue);
                break;
            }
    }

	switch (choiceAddRemove) {
	case 1 :
        switch (choiceAdd) {
            case 1:
                exists = 0;
                for (i = 0; i < setSize; i++) {
                    if (set[i] == setvalue) {  
                        exists = 1;
                        break;
                    }
                }
                if (!exists) {
                    set[setSize++] = setvalue; 
                }
                break;

            case 2:
                collection[collectionSize++] = collectionvalue;
                break;

            case 3:
                return 0;

            default:
                printf("Invalid choice! Please select again.\n");
            }
    case 2 :
    	switch (choiceRemove) {
            case 1:
                exists = 0;
                for (i = 0; i < setSize; i++) {
                    if (set[i] == setvalue) {  
                        exists = 1;
                        
				for (int j = i; j < setSize - 1; j++) {
                set[j] = set[j + 1];
            }
            setSize--;
                        break;
                    }
                }
                
                break;

            case 2:
                exists = 0;
                for (i = 0; i < collectionSize; i++) {
                    if (collection[i] == collectionvalue) {
                        exists = 1;
                       
				for (int j = i; j < collectionSize - 1; j++) {
                collection[j] = collection[j + 1];
            }
            collectionSize--;
                break;
	}
}
			break;
            
            case 3:
                return 0;

            default:
                printf("Invalid choice! Please select again.\n");
            }
    }
}
    return 0;
}