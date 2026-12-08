#include <stdio.h>

#define MAX_NODES 18  // จำนวนโหนดทั้งหมดที่ใช้ใน Linked List (ตัวอักษรของคำ "computer_engineering")

int main() {
    // ข้อมูลใน Array (คำว่า "computer_engineering")
    char data[MAX_NODES] = {'c', 'o', 'm', 'p', 'u', 't', 'e', 'r', '_', 'e', 'n', 'g', 'i', 'n', 'e', 'e', 'r', 'i'};

    // การเชื่อมโยงตำแหน่งของโหนดใน Link Array (กำหนดลำดับการเชื่อมโยงที่ต้องการให้เป็น "computer_engineering")
    int link[MAX_NODES] = {2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, -1};  // link[-1] หมายถึงไม่มีลิงก์ถัดไป

    // กำหนดค่า first (เริ่มต้นที่ index 0 ซึ่งคือ 'c')
    int first = 0;

    // แสดงผล Linked List
    printf("Linked List: ");
    int current = first;
    while (current != -1) {
        printf("%c", data[current]);  // แสดงข้อมูลของโหนดปัจจุบัน
        current = link[current] - 1;  // ไปยังโหนดถัดไป
    }
    printf("\n");

    return 0;
}
