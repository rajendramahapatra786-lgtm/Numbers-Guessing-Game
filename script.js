let number = Math.floor(Math.random() * 10) + 1;
let count = 0;
let gameOver = false;

// 🔊 Sounds (MP3)
const highSound = new Audio("sounds/high.mp3");
const lowSound = new Audio("sounds/low.mp3");
const winSound = new Audio("sounds/win.mp3");

function playSound(sound) {
    sound.pause();
    sound.currentTime = 0;
    sound.play();
}

function checkGuess() {
    if (gameOver) return;

    const guess = Number(document.getElementById("guess").value);

    if (!guess || guess < 1 || guess > 10) {
        document.getElementById("message").innerText =
            "⚠️ Enter a number between 1 and 10";
        return;
    }

    count++;

    let difference = Math.abs(guess - number);

    if (guess > number) {

        if (difference >= 4) {
            document.getElementById("message").innerText = "📈 Too High!";
        }
        else if (difference === 3) {
            document.getElementById("message").innerText = "🙂 Getting Close!";
        }
        else if (difference === 2) {
            document.getElementById("message").innerText = "😮 Very Close!";
        }
        else if (difference === 1) {
            document.getElementById("message").innerText = "🔥 Extremely Close!";
        }

        playSound(highSound);
    }

    else if (guess < number) {

        if (difference >= 4) {
            document.getElementById("message").innerText = "📉 Too Low!";
        }
        else if (difference === 3) {
            document.getElementById("message").innerText = "🙂 Getting Close!";
        }
        else if (difference === 2) {
            document.getElementById("message").innerText = "😮 Very Close!";
        }
        else if (difference === 1) {
            document.getElementById("message").innerText = "🔥 Extremely Close!";
        }

        playSound(lowSound);
    }
    else {
        document.getElementById("message").innerText =
            `🎉 Correct! You guessed it in ${count} attempts!`;
        playSound(winSound);
        gameOver = true;
    }

    document.getElementById("attempts").innerText =
        "Attempts: " + count;
}

function restartGame() {

    // Stop all sounds
    highSound.pause();
    lowSound.pause();
    winSound.pause();

    // Reset sound position
    highSound.currentTime = 0;
    lowSound.currentTime = 0;
    winSound.currentTime = 0;

    number = Math.floor(Math.random() * 10) + 1;
    count = 0;
    gameOver = false;

    document.getElementById("message").innerText = "";
    document.getElementById("attempts").innerText = "";
    document.getElementById("guess").value = "";
}