#include <stdio.h>

int main() {
    int score = 0;
    int answer;

    printf("===== SIMPLE QUIZ GAME =====\n");

    // Question 1
    printf("\n1. Who is the father of C language?\n");
    printf("1) James Gosling\n");
    printf("2) Dennis Ritchie\n");
    printf("3) Bjarne Stroustrup\n");
    printf("4) Guido van Rossum\n");
    printf("Enter your answer (1-4): ");
    scanf("%d", &answer);

    if(answer == 2) {
        printf("Correct!\n");
        score++;
    } else {
        printf("Wrong! Correct answer is Dennis Ritchie.\n");
    }

    // Question 2
    printf("\n2. Which symbol is used to end a statement in C?\n");
    printf("1) :\n");
    printf("2) .\n");
    printf("3) ;\n");
    printf("4) ,\n");
    printf("Enter your answer (1-4): ");
    scanf("%d", &answer);

    if(answer == 3) {
        printf("Correct!\n");
        score++;
    } else {
        printf("Wrong! Correct answer is ;\n");
    }

    // Question 3
    printf("\n3. What is the correct format specifier for integer?\n");
    printf("1) %%f\n");
    printf("2) %%d\n");
    printf("3) %%c\n");
    printf("4) %%s\n");
    printf("Enter your answer (1-4): ");
    scanf("%d", &answer);

    if(answer == 2) {
        printf("Correct!\n");
        score++;
    } else {
        printf("Wrong! Correct answer is %%d\n");
    }

    // Final Score
    printf("\n===== QUIZ COMPLETED =====\n");
    printf("Your total score: %d out of 3\n", score);

    if(score == 3) {
        printf("Excellent!\n");
    } else if(score == 2) {
        printf("Good Job!\n");
    } else {
        printf("Keep Practicing!\n");
    }

    return 0;
}