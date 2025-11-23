let startTime = 0, elapsedTime = 0, timerInterval;
const display = document.getElementById('display');
const lapsList = document.getElementById('laps');

function formatTime(ms) {
  const date = new Date(ms);
  const min = String(date.getUTCMinutes()).padStart(2, '0');
  const sec = String(date.getUTCSeconds()).padStart(2, '0');
  const msPart = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${min}:${sec}.${msPart}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

document.getElementById('start').onclick = () => {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
};

document.getElementById('pause').onclick = () => {
  clearInterval(timerInterval);
};

document.getElementById('reset').onclick = () => {
  clearInterval(timerInterval);
  elapsedTime = 0;
  updateDisplay();
  lapsList.innerHTML = '';
};

document.getElementById('lap').onclick = () => {
  const li = document.createElement('li');
  li.textContent = formatTime(elapsedTime);
  lapsList.appendChild(li);
};

updateDisplay();
