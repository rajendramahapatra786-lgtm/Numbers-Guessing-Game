import random

def play_game():
    number = random.randint(1, 10)
    attempts = 0
    max_attempts = 5

    while attempts < max_attempts:
        try:
            guess = int(input("Enter a number between 1 and 10: "))
        except ValueError:
            print("Invalid input. Enter an integer.")
            continue

        if guess < 1 or guess > 10:
            print("Number out of range.")
            continue

        attempts += 1

        if guess > number:
            print("Too high.")
        elif guess < number:
            print("Too low.")
        else:
            print("Correct guess.")
            print("Attempts:", attempts)
            return

    print("Game over.")
    print("The number was:", number)

play_game()