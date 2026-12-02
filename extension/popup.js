const timerHoursEl = document.getElementById("TimerHours");
const timerMinsEl = document.getElementById("TimerMins");
const timerSecsEl = document.getElementById("TimerSecs");
const pomodoroStartBtn = document.getElementById("pomodoroStartBtn");
const pomodoroEditBtn = document.getElementById("pomodoroEditBtn");
const pomodoroStopBtn = document.getElementById("pomodoroStopBtn");
const alarmSound = document.getElementById("alarmSound");

const swHoursEl = document.getElementById("swHours");
const swMinsEl = document.getElementById("swMins");
const swSecsEl = document.getElementById("swSecs");
const swStartBtn = document.getElementById("swStartBtn");
const swResetBtn = document.getElementById("swResetBtn");
const swStopBtn = document.getElementById("swStopBtn");

const POMODORO_ALARM_NAME = "ctrl3elmFocusAlarm";

let uiInterval = null;
let alertLoopInterval = null;
let isAlarmActive = false;

function splitHMS(totalSeconds) {
  const safeSec = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSec / 3600);
  const mins = Math.floor((safeSec % 3600) / 60);
  const secs = safeSec % 60;
  return {
    hh: String(hours).padStart(2, "0"),
    mm: String(mins).padStart(2, "0"),
    ss: String(secs).padStart(2, "0")
  };
}

function renderPomodoroDisplay(totalSeconds) {
  const { hh, mm, ss } = splitHMS(totalSeconds);
  if (timerHoursEl) timerHoursEl.textContent = hh;
  if (timerMinsEl) timerMinsEl.textContent = mm;
  if (timerSecsEl) timerSecsEl.textContent = ss;
}

function renderStopwatchDisplay(totalSeconds) {
  const { hh, mm, ss } = splitHMS(totalSeconds);
  if (swHoursEl) swHoursEl.textContent = hh;
  if (swMinsEl) swMinsEl.textContent = mm;
  if (swSecsEl) swSecsEl.textContent = ss;
}

async function playSingleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();

    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.value = freq;

      const startTime = ctx.currentTime + idx * 0.2;
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.35, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.19);
    });
  } catch (e) {
    if (alarmSound) {
      alarmSound.currentTime = 0;
      alarmSound.play().catch(() => {});
    }
  }
}

function startRepeatingAlarm() {
  if (isAlarmActive) return;
  isAlarmActive = true;
  if (pomodoroStartBtn) pomodoroStartBtn.textContent = "Stop Alarm";

  playSingleChime();
  alertLoopInterval = setInterval(() => {
    playSingleChime();
  }, 1600);
}

function stopRepeatingAlarm(clearStorageFlag = true) {
  isAlarmActive = false;
  if (alertLoopInterval) {
    clearInterval(alertLoopInterval);
    alertLoopInterval = null;
  }
  if (alarmSound) {
    alarmSound.pause();
    alarmSound.currentTime = 0;
  }
  if (clearStorageFlag) {
    chrome.storage.local.set({ justFinished: false });
  }
}

function updatePomodoroUI() {
  chrome.storage.local.get(
    ["durationMinutes", "remainingSeconds", "isRunning", "endTime", "justFinished"],
    (data) => {
      const duration = data.durationMinutes || 25;
      let remaining =
        data.remainingSeconds !== undefined ? data.remainingSeconds : duration * 60;

      if (data.justFinished) {
        renderPomodoroDisplay(remaining);
        if (pomodoroStartBtn) pomodoroStartBtn.textContent = "Stop Alarm";
        startRepeatingAlarm();
        return;
      }

      if (data.isRunning && data.endTime) {
        const diff = Math.round((data.endTime - Date.now()) / 1000);
        if (diff <= 0) {
          remaining = duration * 60;
          chrome.storage.local.set(
            {
              isRunning: false,
              endTime: null,
              remainingSeconds: remaining,
              justFinished: true
            },
            () => {
              renderPomodoroDisplay(remaining);
              startRepeatingAlarm();
            }
          );
          return;
        } else {
          remaining = diff;
          if (pomodoroStartBtn && !isAlarmActive) {
            pomodoroStartBtn.textContent = "Pause";
          }
        }
      } else {
        if (pomodoroStartBtn && !isAlarmActive) {
          pomodoroStartBtn.textContent = "Start";
        }
      }

      renderPomodoroDisplay(remaining);
    }
  );
}

function updateStopwatchUI() {
  chrome.storage.local.get(
    ["swElapsedSeconds", "swIsRunning", "swStartTimestamp"],
    (data) => {
      const baseElapsed = data.swElapsedSeconds || 0;
      let totalElapsed = baseElapsed;

      if (data.swIsRunning && data.swStartTimestamp) {
        totalElapsed = baseElapsed + Math.max(0, Math.floor((Date.now() - data.swStartTimestamp) / 1000));
        if (swStartBtn) swStartBtn.textContent = "Running";
      } else {
        if (swStartBtn) swStartBtn.textContent = "Start";
      }

      renderStopwatchDisplay(totalElapsed);
    }
  );
}

function updateUI() {
  updatePomodoroUI();
  updateStopwatchUI();
}

pomodoroStartBtn?.addEventListener("click", () => {
  if (isAlarmActive) {
    stopRepeatingAlarm(true);
    updatePomodoroUI();
    return;
  }

  chrome.storage.local.get(
    ["isRunning", "remainingSeconds", "durationMinutes", "endTime"],
    (data) => {
      if (data.isRunning) {
        const remaining = Math.max(1, Math.round((data.endTime - Date.now()) / 1000));
        chrome.alarms.clear(POMODORO_ALARM_NAME);
        chrome.storage.local.set(
          {
            isRunning: false,
            endTime: null,
            remainingSeconds: remaining,
            justFinished: false
          },
          updatePomodoroUI
        );
      } else {
        const secondsToRun = data.remainingSeconds || (data.durationMinutes || 25) * 60;
        const endTime = Date.now() + secondsToRun * 1000;

        chrome.alarms.create(POMODORO_ALARM_NAME, { when: endTime });
        chrome.storage.local.set(
          {
            isRunning: true,
            endTime: endTime,
            justFinished: false
          },
          updatePomodoroUI
        );
      }
    }
  );
});

pomodoroStopBtn?.addEventListener("click", () => {
  stopRepeatingAlarm(false);
  chrome.alarms.clear(POMODORO_ALARM_NAME);
  chrome.storage.local.get(["durationMinutes"], (data) => {
    const defaultSeconds = (data.durationMinutes || 25) * 60;
    chrome.storage.local.set(
      {
        isRunning: false,
        endTime: null,
        remainingSeconds: defaultSeconds,
        justFinished: false
      },
      updatePomodoroUI
    );
  });
});

pomodoroEditBtn?.addEventListener("click", () => {
  chrome.storage.local.get(["durationMinutes"], (data) => {
    const currentMins = data.durationMinutes || 25;
    const input = prompt("Enter Pomodoro duration in minutes (1 - 180):", String(currentMins));
    if (input === null) return;

    const newMins = parseInt(input.trim(), 10);
    if (!Number.isNaN(newMins) && newMins > 0 && newMins <= 180) {
      stopRepeatingAlarm(false);
      chrome.alarms.clear(POMODORO_ALARM_NAME);
      chrome.storage.local.set(
        {
          durationMinutes: newMins,
          remainingSeconds: newMins * 60,
          isRunning: false,
          endTime: null,
          justFinished: false
        },
        updatePomodoroUI
      );
    }
  });
});

swStartBtn?.addEventListener("click", () => {
  chrome.storage.local.get(["swIsRunning", "swElapsedSeconds"], (data) => {
    if (data.swIsRunning) return;
    chrome.storage.local.set(
      {
        swIsRunning: true,
        swStartTimestamp: Date.now(),
        swElapsedSeconds: data.swElapsedSeconds || 0
      },
      updateStopwatchUI
    );
  });
});

swStopBtn?.addEventListener("click", () => {
  chrome.storage.local.get(
    ["swIsRunning", "swElapsedSeconds", "swStartTimestamp"],
    (data) => {
      if (!data.swIsRunning) return;
      const extraSeconds = data.swStartTimestamp
        ? Math.max(0, Math.floor((Date.now() - data.swStartTimestamp) / 1000))
        : 0;
      const updatedElapsed = (data.swElapsedSeconds || 0) + extraSeconds;

      chrome.storage.local.set(
        {
          swIsRunning: false,
          swStartTimestamp: null,
          swElapsedSeconds: updatedElapsed
        },
        updateStopwatchUI
      );
    }
  );
});

swResetBtn?.addEventListener("click", () => {
  chrome.storage.local.set(
    {
      swIsRunning: false,
      swStartTimestamp: null,
      swElapsedSeconds: 0
    },
    updateStopwatchUI
  );
});

updateUI();
uiInterval = setInterval(updateUI, 1000);