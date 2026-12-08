#include <stdio.h>
#include <stdlib.h>

int main() {
    short int Number, Frontier;
    float FNum, Tpoint;

    // รับค่าจากผู้ใช้
    printf("Enter a value for Number : ");
    scanf("%hd", &Number);
    
    printf("Enter a value for Frontier : ");
    scanf("%hd", &Frontier);
    
    printf("Enter a value for FNum : ");
    scanf("%f", &FNum);
    
    printf("Enter a value for Tpoint : ");
    scanf("%f", &Tpoint);
    
    // แสดงค่าที่รับจากผู้ใช้
    printf("\nValue of Number Variable is %d", Number);
    printf("\nValue of Frontier Variable is %d", Frontier);
    printf("\nValue of FNum Variable is %f", FNum);
    printf("\nValue of Tpoint Variable is %.2f\n", Tpoint);
    
    return 0;
}