let number = Math.floor(Math.random() * 10) + 1;
let count = 0;
let gameOver = false;

// 🔊 Sounds (MP3)
const highSound = new Audio("sounds/high.mp3");
const lowSound  = new Audio("sounds/low.mp3");
const winSound  = new Audio("sounds/win.mp3");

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

    if (guess > number) {
        document.getElementById("message").innerText = "📈 Too High!";
        playSound(highSound);
    }
    else if (guess < number) {
        document.getElementById("message").innerText = "📉 Too Low!";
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
    number = Math.floor(Math.random() * 10) + 1;
    count = 0;
    gameOver = false;

    document.getElementById("message").innerText = "";
    document.getElementById("attempts").innerText = "";
    document.getElementById("guess").value = "";
}