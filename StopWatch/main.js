let setElapsed = 0; // fixed spelling
let interval = null;

const time = document.getElementById('time');

function padStart(value){
    return String(value).padStart(2,"0")
}

function setTime() {
    const minutes = Math.floor(setElapsed / 60)
    const seconds = setElapsed % 60
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`;
}

function timer() {
    setElapsed++;
    setTime();
}

function setStart() {
    if (interval === null) {
        interval = setInterval(timer, 1000);
    }
}

function setStop() {
    clearInterval(interval);
    interval = null;
}

function setReset() {
    clearInterval(interval);
    interval = null;
    setElapsed = 0;
    setTime();
}
