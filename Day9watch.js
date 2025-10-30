let totalSeconds = 0;
let intervalId = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    return `${mm}:${ss}`;
}

function updateDisplay() {
    display.textContent = formatTime(totalSeconds);
}

startBtn.addEventListener("click", function () {
    
    if (intervalId !== null) return;

    intervalId = setInterval(function () {
        totalSeconds += 1;
        updateDisplay();
    }, 1000);

    startBtn.disabled = true;
    stopBtn.disabled = false;
});

stopBtn.addEventListener("click", function () {
    if (intervalId === null) return;
    clearInterval(intervalId);
    intervalId = null;

    startBtn.disabled = false;
    stopBtn.disabled = true;
});


resetBtn.addEventListener("click", function () {

    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
    totalSeconds = 0;
    updateDisplay();


    startBtn.disabled = false;
    stopBtn.disabled = true;
});


updateDisplay();