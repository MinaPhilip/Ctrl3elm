
const API_URL = "http://localhost:3000/users";
const COURSES_API = "http://localhost:3000/courses";

const $ = (id) => document.getElementById(id);

let loggedInUser = null;
let currentUser = null;
let coursesCardData = [];
let selectedCourse = null;



function getSavedUser() {
    const savedUser =
        localStorage.getItem("currentUser") ||
        sessionStorage.getItem("currentUser");

    if (!savedUser) {
        window.location.href = "auth/login.html";
        return null;
    }

    try {
        return JSON.parse(savedUser);
    } catch (error) {
        console.error("Invalid saved user:", error);
        window.location.href = "auth/login.html";
        return null;
    }
}



async function getCurrentUser() {
    try {
        const response = await fetch(`${API_URL}/${loggedInUser.id}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        currentUser = await response.json();

        currentUser.courses = currentUser.courses || [];

        currentUser.tasks = currentUser.tasks || [
            [], [], [], [], [], [], []
        ];

        while (currentUser.tasks.length < 7) {
            currentUser.tasks.push([]);
        }

        $("username").textContent =
            loggedInUser.name || loggedInUser.username || "User";

        return true;

    } catch (error) {
        console.error(error);
        alert("Unable to load user data.");

        localStorage.removeItem("currentUser");
        sessionStorage.removeItem("currentUser");

        window.location.href = "auth/login.html";
        return false;
    }
}



async function updateUser(updatedData) {
    try {
        const response = await fetch(`${API_URL}/${currentUser.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) {
            throw new Error("Failed to update user");
        }

        currentUser = await response.json();

        return true;

    } catch (error) {
        console.error(error);
        alert("Failed to save your changes.");
        return false;
    }
}


async function getCourseCardsData() {
    try {
        const response = await fetch(COURSES_API);

        if (!response.ok) {
            throw new Error("Could not load courses");
        }

        coursesCardData = await response.json();

        return true;

    } catch (error) {
        console.error(error);
        alert("Unable to load courses.");
        return false;
    }
}



const scheduleTabBTN = $("ScheduleBTN");
const coursesTabBTN = $("coursesBTN");
const focusTabBTN = $("focusBTN");

const scheduleTab = $("schedule");
const coursesTab = $("courses");
const focusTab = $("Focus");

function showTab(selectedTab) {

    scheduleTab.classList.add("disappear");
    coursesTab.classList.add("disappear");
    focusTab.classList.add("disappear");

    scheduleTabBTN.classList.remove("dNav-active");
    coursesTabBTN.classList.remove("dNav-active");
    focusTabBTN.classList.remove("dNav-active");

    selectedTab.tab.classList.remove("disappear");
    selectedTab.button.classList.add("dNav-active");
}

scheduleTabBTN.addEventListener("click", () => {
    showTab({
        tab: scheduleTab,
        button: scheduleTabBTN
    });
});

coursesTabBTN.addEventListener("click", () => {
    showTab({
        tab: coursesTab,
        button: coursesTabBTN
    });
});

focusTabBTN.addEventListener("click", () => {
    showTab({
        tab: focusTab,
        button: focusTabBTN
    });
});



const settingsBox = $("settingsBox");
const settingsBTN = $("settingsIcon");

settingsBTN.addEventListener("click", () => {
    settingsBox.classList.toggle("disappear");
});



const darkBTN = $("darkToggle");

darkBTN.addEventListener("change", () => {

    document.body.classList.toggle("lightMode");

    scheduleTabBTN.classList.toggle("darkColors-for-nav");
    coursesTabBTN.classList.toggle("darkColors-for-nav");
    focusTabBTN.classList.toggle("darkColors-for-nav");

});




let pomodoroSeconds = 25 * 60;
let pomodoroInterval = null;
let isPomodoroRunning = false;

const tHours = $("TimerHours");
const tMins = $("TimerMins");
const tSecs = $("TimerSecs");

const pomodoroStartBtn = $("pomodoroStartBtn");
const pomodoroStopBtn = $("pomodoroStopBtn");
const pomodoroEditBtn = $("pomodoroEditBtn");


function updatePomodoroDisplay() {

    let h = Math.floor(pomodoroSeconds / 3600);
    let m = Math.floor((pomodoroSeconds % 3600) / 60);
    let s = pomodoroSeconds % 60;

    tHours.textContent = String(h).padStart(2, "0");
    tMins.textContent = String(m).padStart(2, "0");
    tSecs.textContent = String(s).padStart(2, "0");
}


pomodoroStartBtn.addEventListener("click", () => {

    if (isPomodoroRunning || pomodoroSeconds <= 0) return;

    isPomodoroRunning = true;

    pomodoroInterval = setInterval(() => {

        if (pomodoroSeconds > 0) {

            pomodoroSeconds--;
            updatePomodoroDisplay();

        } else {

            clearInterval(pomodoroInterval);
            isPomodoroRunning = false;

            const alarm = $("alarmSound");

            alarm.currentTime = 0;
            alarm.play();

            setTimeout(() => {
                alarm.pause();
                alarm.currentTime = 0;
            }, 2000);

            alert("Pomodoro session finished!");

        }

    }, 1000);

});


pomodoroStopBtn.addEventListener("click", () => {

    clearInterval(pomodoroInterval);
    isPomodoroRunning = false;

});


pomodoroEditBtn.addEventListener("click", () => {

    if (isPomodoroRunning) return;

    const newMins = prompt("Enter minutes for Pomodoro:", "25");

    if (newMins === null) return;

    const minutes = Number(newMins);

    if (!Number.isInteger(minutes) || minutes <= 0) {
        alert("Please enter a valid number of minutes.");
        return;
    }

    pomodoroSeconds = minutes * 60;

    updatePomodoroDisplay();

});

updatePomodoroDisplay();




let stopwatchSeconds = 0;
let stopwatchInterval = null;
let isStopwatchRunning = false;

const swHours = $("swHours");
const swMins = $("swMins");
const swSecs = $("swSecs");

const swStartBtn = $("swStartBtn");
const swStopBtn = $("swStopBtn");
const swResetBtn = $("swResetBtn");


function updateStopwatchDisplay() {

    let h = Math.floor(stopwatchSeconds / 3600);
    let m = Math.floor((stopwatchSeconds % 3600) / 60);
    let s = stopwatchSeconds % 60;

    swHours.textContent = String(h).padStart(2, "0");
    swMins.textContent = String(m).padStart(2, "0");
    swSecs.textContent = String(s).padStart(2, "0");

}


swStartBtn.addEventListener("click", () => {

    if (isStopwatchRunning) return;

    isStopwatchRunning = true;

    stopwatchInterval = setInterval(() => {

        stopwatchSeconds++;
        updateStopwatchDisplay();

    }, 1000);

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

updateStopwatchDisplay();




const exploreCoursesContanier = $("exploreCoursesContanier");

function exploreCoursesDisplay() {

    exploreCoursesContanier.innerHTML = "";

    coursesCardData.forEach(course => {

        const courseCardImported = `

            <div class="course-card glass-card">

                <img src="${course.img}" alt="Course Image">

                <h3>${course.name}</h3>

                <p>${course.desc}</p>

                <button class="addCourseBTN">Add Course</button>

            </div>

        `;

        exploreCoursesContanier.insertAdjacentHTML(
            "beforeend",
            courseCardImported
        );

    });

}



exploreCoursesContanier.addEventListener("click", addCourse);



const curruntUserCoursesContainer = $("myCoursesContainer");


function myCoursesLoading() {

    curruntUserCoursesContainer.innerHTML = "";

    coursesCardData.forEach(course => {

        const userHasCourse = currentUser.courses.some(
            id => String(id) === String(course.id)
        );

        if (userHasCourse) {

            const courseCardImported = `

                <div class="course-card glass-card">

                    <img src="${course.img}" alt="Course Image">

                    <h3>${course.name}</h3>

                    <p>${course.desc}</p>

                    <button
                        class="viewCourseBTN"
                        data-course-id="${course.id}"
                    >
                        View Course
                    </button>

                </div>

            `;

            curruntUserCoursesContainer.insertAdjacentHTML(
                "beforeend",
                courseCardImported
            );

        }

    });

}



curruntUserCoursesContainer.addEventListener("click", viewCourse);



const playList = $("coursePlayList");
const curruntVid = $("curruntVid");
const playName = $("coursePlayName");
const coursesContanier = $("viewCourseContainer");


async function viewCourse(event) {

    const button = event.target.closest(".viewCourseBTN");

    if (!button) return;

    const courseId = button.dataset.courseId;

    try {


        const response = await fetch(`${COURSES_API}/${courseId}`);

        if (!response.ok) {
            throw new Error("Course not found");
        }

        const course = await response.json();

        const videosForThisCourse = course.videos || [];

        playName.textContent = course.name;

        playList.classList.remove("disappear");
        curruntVid.classList.remove("disappear");
        coursesContanier.classList.remove("disappear");


        playList.querySelectorAll(".videoCard").forEach(card => {
            card.remove();
        });



        if (videosForThisCourse.length === 0) {

            $("empededVid").setAttribute("src", "");

            alert("No videos available for this course yet.");
            return;

        }



        videosForThisCourse.forEach((video, index) => {

            const cardHtml = `

                <div
                    class="videoCard ${index === 0 ? "active" : ""}"
                    data-video-url="${video.url}"
                >

                    <i class="fa-solid fa-video"></i>

                    <h5>${video.title}</h5>

                    <p>${video.desc}</p>

                </div>

            `;

            playList.insertAdjacentHTML("beforeend", cardHtml);

        });



        const currentVideo = $("empededVid");

        currentVideo.setAttribute(
            "src",
            videosForThisCourse[0].url
        );

    } catch (error) {

        console.error(error);
        alert("Unable to load course videos.");

    }

}



const closeBTN = $("PlayListCloseBTN");

closeBTN.addEventListener("click", () => {

    if (window.confirm("Course will be closed. Are you sure?")) {

        playList.classList.add("disappear");
        curruntVid.classList.add("disappear");
        coursesContanier.classList.add("disappear");

        $("empededVid").setAttribute("src", "");

    }

});




function changeVideo(event) {

    const selected = event.target.closest(".videoCard");

    if (!selected) return;

    const vid = $("empededVid");

    const allVideos = document.querySelectorAll(".videoCard");

    allVideos.forEach(video => {
        video.classList.remove("active");
    });

    selected.classList.add("active");

    const src = selected.getAttribute("data-video-url");

    vid.setAttribute("src", src);

}

playList.addEventListener("click", changeVideo);




const minBTN = $("minimizeButton");
const maxBTN = $("maxmize");

minBTN.addEventListener("click", () => {

    playList.classList.add("disappear");
    maxBTN.classList.remove("disappear");

});


maxBTN.addEventListener("click", () => {

    playList.classList.remove("disappear");
    maxBTN.classList.add("disappear");

});




const addPopup = $("addCoursePOPUP");
const codeInput = $("courseCode");
const codeConfirmBTN = $("codeConfirmBTN");
const popupContainer = $("CoursePOPUPcontainer");
const closePOPUPbtn = $("codePOPUPcloseBTN");


function addCourse(event) {

    if (!event.target.classList.contains("addCourseBTN")) return;

    const currentCard = event.target.closest(".course-card");

    const courseTitle = currentCard
        .querySelector("h3")
        .textContent.trim();

    selectedCourse = coursesCardData.find(
        course => course.name === courseTitle
    );

    if (!selectedCourse) {
        alert("Course not found.");
        return;
    }

    const alreadyAdded = currentUser.courses.some(
        id => String(id) === String(selectedCourse.id)
    );

    if (alreadyAdded) {
        alert("You already have this course.");
        return;
    }

    addPopup.classList.remove("disappear");
    popupContainer.classList.remove("disappear");

}


function closeCoursePopup() {

    addPopup.classList.add("disappear");
    popupContainer.classList.add("disappear");

    codeInput.value = "";
    selectedCourse = null;

}

closePOPUPbtn.addEventListener("click", closeCoursePopup);



codeConfirmBTN.addEventListener("click", async () => {

    if (!selectedCourse) return;

    const enteredCode = codeInput.value.trim();

    if (enteredCode === "") {
        alert("Please enter a course code.");
        return;
    }

    try {

        const response = await fetch(
            `${COURSES_API}/${selectedCourse.id}`
        );

        if (!response.ok) {
            throw new Error("Course not found.");
        }

        const latestCourse = await response.json();

        const alreadyAdded = currentUser.courses.some(
            id => String(id) === String(latestCourse.id)
        );

        if (alreadyAdded) {
            alert("Course already added.");
            closeCoursePopup();
            return;
        }

        const codeExists = (latestCourse.codes || []).includes(enteredCode);

        if (!codeExists) {
            alert("Invalid Code.");
            return;
        }

        const usedCodes = latestCourse.usedCodes || [];

        if (usedCodes.includes(enteredCode)) {
            alert("This code has already been used.");
            return;
        }


        const updatedCourses = [
            ...currentUser.courses,
            latestCourse.id
        ];

        const userUpdated = await updateUser({
            courses: updatedCourses
        });

        if (!userUpdated) return;


        const updatedUsedCodes = [
            ...usedCodes,
            enteredCode
        ];

        const courseUpdateResponse = await fetch(
            `${COURSES_API}/${latestCourse.id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    usedCodes: updatedUsedCodes
                })
            }
        );

        if (!courseUpdateResponse.ok) {
            alert("Course added, but code status could not be updated.");
        }

        alert("Course added successfully!");

        closeCoursePopup();

        myCoursesLoading();

    } catch (error) {

        console.error(error);
        alert("Something went wrong while adding the course.");

    }

});




const today = new Date();
const dayOfWeek = today.getDay();

const todayIndex = (dayOfWeek + 1) % 7;



const addTaskPOPUP = $("taskAdditionPOPUP");
const taskInput = $("taskINPUT");
const selectedDayTask = $("tasksADDITIONDay");

const taskCancelBTN = $("taskCancelBTN");
const taskAddBTN = $("taskAdditionBTN");
const editTableBTN = $("tableEditBTN");

const toDoContainer = $("todoTasksInner");



function displayTable() {

    const taskContainers = [
        $("task1"),
        $("task2"),
        $("task3"),
        $("task4"),
        $("task5"),
        $("task6"),
        $("task7")
    ];

    taskContainers.forEach((container, index) => {

        container.innerHTML = "";

        const tasks = currentUser.tasks[index] || [];

        tasks.forEach(task => {

            const taskHTML = `<p>${task}</p>`;

            container.insertAdjacentHTML(
                "beforeend",
                taskHTML
            );

        });

    });

}



function displayTodayTasks() {

    toDoContainer.innerHTML = "";

    const todayTasks = currentUser.tasks[todayIndex] || [];

    todayTasks.forEach((task, index) => {

        const todoTask = `

            <div class="task" data-index="${index}">

                <input type="checkbox">

                <label>${task}</label>

            </div>

        `;

        toDoContainer.insertAdjacentHTML(
            "beforeend",
            todoTask
        );

    });

}



editTableBTN.addEventListener("click", () => {

    addTaskPOPUP.classList.remove("disappear");

});


taskCancelBTN.addEventListener("click", () => {

    addTaskPOPUP.classList.add("disappear");

    taskInput.value = "";
    selectedDayTask.value = "0";

});


taskAddBTN.addEventListener("click", async () => {

    const task = taskInput.value.trim();

    const day = Number(selectedDayTask.value);

    if (task === "") {
        alert("Cannot add empty tasks!");
        return;
    }

    if (day < 1 || day > 7) {
        alert("Please select a day.");
        return;
    }

    const dayIndex = day - 1;

    currentUser.tasks[dayIndex].push(task);

    const saved = await updateUser({
        tasks: currentUser.tasks
    });

    if (!saved) {

        currentUser.tasks[dayIndex].pop();

        return;

    }

    displayTable();
    displayTodayTasks();

    taskInput.value = "";
    selectedDayTask.value = "0";

    addTaskPOPUP.classList.add("disappear");

});


toDoContainer.addEventListener("change", async (event) => {

    if (event.target.type !== "checkbox") return;

    if (!event.target.checked) return;

    const selectedTask = event.target.closest(".task");

    if (!selectedTask) return;

    const taskIndex = Number(selectedTask.dataset.index);

    const removedTask = currentUser.tasks[todayIndex].splice(
        taskIndex,
        1
    );

    const saved = await updateUser({
        tasks: currentUser.tasks
    });

    if (!saved) {

        currentUser.tasks[todayIndex].splice(
            taskIndex,
            0,
            removedTask[0]
        );

    }

    displayTable();
    displayTodayTasks();

});



async function initializeDashboard() {

    loggedInUser = getSavedUser();

    if (!loggedInUser || !loggedInUser.id) return;

    const userLoaded = await getCurrentUser();

    if (!userLoaded) return;

    const coursesLoaded = await getCourseCardsData();

    if (!coursesLoaded) return;

    exploreCoursesDisplay();
    myCoursesLoading();

    displayTable();
    displayTodayTasks();

    const loadingBox = document.querySelectorAll(".sk-chase");

    loadingBox.forEach(element => {
        element.classList.add("disappear");
    });

}



initializeDashboard();
