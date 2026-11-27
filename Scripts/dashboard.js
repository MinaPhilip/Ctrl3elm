// Sript for navigation between tabs 

// buttons intiallizing
let scheduleTabBTN = document.getElementById("ScheduleBTN");
let coursesTabBTN = document.getElementById("coursesBTN");
let focusTabBTN = document.getElementById("focusBTN");
// tabs or container intiallizing
let scheduleTab = document.getElementById("schedule");
let coursesTab = document.getElementById("courses");
let focusTab = document.getElementById("Focus");

scheduleTabBTN.addEventListener('click' , function(){
    scheduleTab.classList.remove("disappear");
    coursesTab.classList.add("disappear");
    focusTab.classList.add("disappear");
    scheduleTabBTN.classList.add("dNav-active");
    coursesTabBTN.classList.remove("dNav-active");
    focusTabBTN.classList.remove("dNav-active");
});
coursesTabBTN.addEventListener('click' , function(){
    scheduleTab.classList.add("disappear");
    coursesTab.classList.remove("disappear");
    focusTab.classList.add("disappear");
    scheduleTabBTN.classList.remove("dNav-active");
    coursesTabBTN.classList.add("dNav-active");
    focusTabBTN.classList.remove("dNav-active");
});
focusTabBTN.addEventListener('click' , function(){
    scheduleTab.classList.add("disappear");
    coursesTab.classList.add("disappear");
    focusTab.classList.remove("disappear");
    scheduleTabBTN.classList.remove("dNav-active");
    coursesTabBTN.classList.remove("dNav-active");
    focusTabBTN.classList.add("dNav-active");
});




// for toggling settings bar
let settingsBox = document.getElementById("settingsBox");
let settingsBTN = document.getElementById("settingsIcon");
settingsBTN.addEventListener("click" , function(){
    settingsBox.classList.toggle("disappear");
})


// for toggling dark mode
let darkBTN = document.getElementById("darkToggle");
darkBTN.addEventListener("change" , function(){
    document.body.classList.toggle("lightMode");
    scheduleTabBTN.classList.toggle("darkColors-for-nav");
    coursesTabBTN.classList.toggle("darkColors-for-nav");
    focusTabBTN.classList.toggle("darkColors-for-nav");
})



// JS template for timer and stopwatch
// --- TIMER LOGIC ---
let pomodoroSeconds = 25 * 60; // Default 25 minutes
let pomodoroInterval = null;
let isPomodoroRunning = false;

const tHours = document.getElementById("TimerHours");
const tMins = document.getElementById("TimerMins");
const tSecs = document.getElementById("TimerSecs");
const pomodoroStartBtn = document.getElementById("pomodoroStartBtn");
const pomodoroStopBtn = document.getElementById("pomodoroStopBtn");
const pomodoroEditBtn = document.getElementById("pomodoroEditBtn");

function updatePomodoroDisplay() {
    let h = Math.floor(pomodoroSeconds / 3600);
    let m = Math.floor((pomodoroSeconds % 3600) / 60);
    let s = pomodoroSeconds % 60;

    tHours.textContent = String(h).padStart(2, '0');
    tMins.textContent = String(m).padStart(2, '0');
    tSecs.textContent = String(s).padStart(2, '0');
}

pomodoroStartBtn.addEventListener("click", () => {
    if (!isPomodoroRunning) {
        isPomodoroRunning = true;
        pomodoroInterval = setInterval(() => {
            if (pomodoroSeconds > 0) {
                pomodoroSeconds--;
                updatePomodoroDisplay();
            } else {
                clearInterval(pomodoroInterval);
                isPomodoroRunning = false;
                const alarm = document.getElementById("alarmSound");
                alarm.currentTime = 0; 
                alarm.play();
                setTimeout(() => {
                    alarm.pause();
                    alarm.currentTime = 0; 
                }, 2000); 
                alert("Pomodoro session finished!");
            }
        }, 1000);
    }
});

pomodoroStopBtn.addEventListener("click", () => {
    clearInterval(pomodoroInterval);
    isPomodoroRunning = false;
});

pomodoroEditBtn.addEventListener("click", () => {
    if (isPomodoroRunning) return;
    let newMins = prompt("Enter minutes for Pomodoro:", "25");
    if (newMins !== null && !isNaN(newMins)) {
        pomodoroSeconds = parseInt(newMins) * 60;
        updatePomodoroDisplay();
    }
});


// --- STOPWATCH LOGIC ---
let stopwatchSeconds = 0;
let stopwatchInterval = null;
let isStopwatchRunning = false;

const swHours = document.getElementById("swHours");
const swMins = document.getElementById("swMins");
const swSecs = document.getElementById("swSecs");
const swStartBtn = document.getElementById("swStartBtn");
const swStopBtn = document.getElementById("swStopBtn");
const swResetBtn = document.getElementById("swResetBtn");

function updateStopwatchDisplay() {
    let h = Math.floor(stopwatchSeconds / 3600);
    let m = Math.floor((stopwatchSeconds % 3600) / 60);
    let s = stopwatchSeconds % 60;

    swHours.textContent = String(h).padStart(2, '0');
    swMins.textContent = String(m).padStart(2, '0');
    swSecs.textContent = String(s).padStart(2, '0');
}

swStartBtn.addEventListener("click", () => {
    if (!isStopwatchRunning) {
        isStopwatchRunning = true;
        stopwatchInterval = setInterval(() => {
            stopwatchSeconds++;
            updateStopwatchDisplay();
        }, 1000);
    }
});

swStopBtn.addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
});

swResetBtn.addEventListener("click", () => {
    clearInterval(stopwatchInterval);
    isStopwatchRunning = false;
    stopwatchSeconds = 0;
    updateStopwatchDisplay();
}); 


// For sound after timer finishes
