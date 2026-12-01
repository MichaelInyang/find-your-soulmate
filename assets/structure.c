#include <stdio.h>

struct issue {
    int no;
    char name[30];
};

int main()  {
    printf("The size is %d\n", sizeof(struct issue));
    return 0;
}