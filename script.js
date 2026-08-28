let startClock = (
  hourElement,
  minuteElement,
  secondElement,
  dateElement,
  daysElements
) => {
  let updateClock = () => {
    let now = new Date();
    hourElement.innerText = String(now.getHours()).padStart(2, "0");
    minuteElement.innerText = String(now.getMinutes()).padStart(2, "0");
    secondElement.innerText = String(now.getSeconds()).padStart(2, "0");
    let dayIndex = now.getDay();
    for (let i = 0; i < daysElements.length; i++) {
      daysElements[i].classList.toggle("active", i === dayIndex);
    }
    let day = now.getDate();
    let monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    let month = monthNames[now.getMonth()];
    let year = now.getFullYear();
    dateElement.innerText = `${day} ${month} ${year}`;
  };
  updateClock();
  setInterval(updateClock, 1000);
};

let setupStopwatch = () => {
  let displayElement = document.querySelector("#stopwatchDisplay");
  let startButton = document.querySelector("#startStopwatch");
  let resetButton = document.querySelector("#resetStopwatch");
  let interval = null;
  let stopwatchTime = 0;

  let formatStopwatchTime = (time) => {
    let centiseconds = time % 100;
    let totalSeconds = Math.floor(time / 100);
    let hours = Math.floor(totalSeconds / 3600);
    let minutes = Math.floor((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(
      2,
      "0"
    )}`;
  };

  startButton.addEventListener("click", () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
      startButton.innerText = "ادامه";
    } else {
      interval = setInterval(() => {
        stopwatchTime++;
        displayElement.innerText = formatStopwatchTime(stopwatchTime);
      }, 10);
      startButton.innerText = "توقف";
    }
  });

  resetButton.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    stopwatchTime = 0;
    displayElement.innerText = "00:00:00.00";
    startButton.innerText = "شروع";
  });
};

let setupTimer = () => {
  let displayElement = document.querySelector("#timerDisplay");
  let startButton = document.querySelector("#startTimer");
  let resetButton = document.querySelector("#resetTimer");
  let alarmSound = document.querySelector("#alarmSound");
  let hourInput = document.querySelector("#timerHour");
  let minuteInput = document.querySelector("#timerMinute");
  let secondInput = document.querySelector("#timerSecond");
  let interval = null;
  let totalSeconds = 0;
  let isPaused = false;

  let formatTimerTime = (seconds) => {
    let hours = Math.floor(seconds / 3600);
    let minutes = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  };

  startButton.addEventListener("click", () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
      isPaused = true;
      startButton.innerText = "ادامه";
    } else {
      if (isPaused) {
        isPaused = false;
      } else if (totalSeconds === 0) {
        let hours = parseInt(hourInput.value) || 0;
        let minutes = parseInt(minuteInput.value) || 0;
        let seconds = parseInt(secondInput.value) || 0;
        totalSeconds = hours * 3600 + minutes * 60 + seconds;
        if (totalSeconds <= 0) return alert("زمان معتبر وارد کنید");
      }
      interval = setInterval(() => {
        if (totalSeconds <= 0) {
          clearInterval(interval);
          interval = null;
          alarmSound.play();
          alert("زمان تمام شد!");
          displayElement.innerText = "00:00:00";
          startButton.innerText = "شروع";
          totalSeconds = 0;
          isPaused = false;
          return;
        }
        totalSeconds--;
        displayElement.innerText = formatTimerTime(totalSeconds);
      }, 1000);
      startButton.innerText = "توقف";
    }
  });

  resetButton.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    totalSeconds = 0;
    isPaused = false;
    displayElement.innerText = "00:00:00";
    hourInput.value = "";
    minuteInput.value = "";
    secondInput.value = "";
    startButton.innerText = "شروع";
  });
};

let clockTab = document.querySelector("#clockTab");
let stopwatchTab = document.querySelector("#stopwatchTab");
let timerTab = document.querySelector("#timerTab");
let pomodoroTab = document.querySelector("#pomodoroTab");
let clockContent = document.querySelector("#clockContent");
let stopwatchContent = document.querySelector("#stopwatchContent");
let timerContent = document.querySelector("#timerContent");
let pomodoroContent = document.querySelector("#pomodoroContent");

clockTab.addEventListener("click", () => {
  clockContent.classList.remove("hidden");
  stopwatchContent.classList.add("hidden");
  timerContent.classList.add("hidden");
  pomodoroContent.classList.add("hidden");
});
stopwatchTab.addEventListener("click", () => {
  clockContent.classList.add("hidden");
  stopwatchContent.classList.remove("hidden");
  timerContent.classList.add("hidden");
  pomodoroContent.classList.add("hidden");
});
timerTab.addEventListener("click", () => {
  clockContent.classList.add("hidden");
  stopwatchContent.classList.add("hidden");
  timerContent.classList.remove("hidden");
  pomodoroContent.classList.add("hidden");
});
pomodoroTab.addEventListener("click", () => {
  clockContent.classList.add("hidden");
  stopwatchContent.classList.add("hidden");
  timerContent.classList.add("hidden");
  pomodoroContent.classList.remove("hidden");
});

startClock(
  document.querySelector("#hour"),
  document.querySelector("#minute"),
  document.querySelector("#second"),
  document.querySelector("#date"),
  document.querySelectorAll(".dayItem")
);
setupStopwatch();
setupTimer();

let setupPomodoro = () => {
  let displayElement = document.querySelector("#pomodoroDisplay");
  let startButton = document.querySelector("#startPomodoro");
  let resetButton = document.querySelector("#resetPomodoro");
  let alarmSound = document.querySelector("#alarmSoundPomodoro");

  let pomodoro = 25;
  let second = 0;
  let breakTime = 5;
  let fullBreak = 30;
  let pomodoroCount = 0;
  let isBreak = false;
  let interval = null;
  let isRunning = false;

  const updateDisplay = () => {
    displayElement.innerText = `${String(pomodoro).padStart(2, "0")}:${String(
      second
    ).padStart(2, "0")}`;
  };

  const startWork = () => {
    pomodoro = 25;
    second = 0;
    isBreak = false;
    updateDisplay();
  };
  const startShortBreak = () => {
    pomodoro = breakTime;
    second = 0;
    isBreak = true;
    updateDisplay();
  };
  const startLongBreak = () => {
    pomodoro = fullBreak;
    second = 0;
    isBreak = true;
    updateDisplay();
  };

  updateDisplay();

  startButton.addEventListener("click", () => {
    if (isRunning) {
      clearInterval(interval);
      isRunning = false;
      startButton.innerText = "ادامه";
      return;
    }
    isRunning = true;
    startButton.innerText = "توقف";
    interval = setInterval(() => {
      if (second === 0) {
        if (pomodoro === 0) {
          clearInterval(interval);
          isRunning = false;
          startButton.innerText = "شروع";
          if (alarmSound) alarmSound.play();
          if (!isBreak) {
            pomodoroCount++;
            alert(`پومودورو شماره ${pomodoroCount} تمام شد!`);
            if (pomodoroCount % 4 === 0) {
              alert("حالا وقت استراحت بلند ۳۰ دقیقه‌ای است!");
              startLongBreak();
            } else {
              alert("۵ دقیقه استراحت کوتاه بگیر!");
              startShortBreak();
            }
          } else {
            alert("استراحت تمام شد، برگرد به کار 💪");
            startWork();
          }
          updateDisplay();
          return;
        } else {
          pomodoro--;
          second = 59;
          updateDisplay();
        }
      } else {
        second--;
        updateDisplay();
      }
    }, 1000);
  });

  resetButton.addEventListener("click", () => {
    clearInterval(interval);
    isRunning = false;
    pomodoro = 25;
    second = 0;
    isBreak = false;
    startButton.innerText = "شروع";
    displayElement.innerText = "25:00";
  });
};

setupPomodoro();
