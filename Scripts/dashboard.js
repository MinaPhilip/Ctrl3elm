// Geting data from API
let users = [];
let currentLoggenInUser = "";

let coursesCardData = [];
let coursesDataBase = {};

async function loadAllData() {
    try{
        const [usersData,courseCard,coursesData,login] = await Promise.all([
            fetch("http://localhost:3000/users"),
            fetch("http://localhost:3000/coursesCardData"),
            fetch("http://localhost:3000/coursesDataBase"),
            fetch("http://localhost:3000/CurruntLoggedInUserIndex")
        ])

        users = await usersData.json();
        coursesCardData = await courseCard.json();
        let getFUllcourseData = await coursesData.json();
        coursesDataBase = getFUllcourseData[0];
        let logInInfo = await login.json();
        // console.log(logInInfo[0].userIndex);
        

        if((logInInfo[0].userIndex) === -1){
            window.location.href = "auth/login.html"
        }
        currentLoggenInUser = users[logInInfo[0].userIndex];
        let usernameTEXT = document.getElementById("username");
        usernameTEXT.textContent = currentLoggenInUser.username;
        exploreCoursesDisplay();
        myCoursesLoading ();
        loadingBox.forEach(element => {
            element.classList.add("disappear");
    })
        displayTable();
        showAllTasksFromData();
}catch(error){ 
    console.log(error);
}
}
// showAllTasksFromData();
loadAllData();

// For loading animation
let loadingBox = document.querySelectorAll(".sk-chase");

// async function getUsers(){
//     try{
//         const response = await fetch ("http://localhost:3000/users");
//         users = await response.json();
        
//         currentLoggenInUser = users[0];
//         let usernameTEXT = document.getElementById("username");
//         usernameTEXT.textContent = currentLoggenInUser.username;
//         displayTable();
//     }catch(error){
//         console.log(error);
//     }
//     loadingBox.forEach(element => {
//         element.classList.add("disappear");
//     })
// }
// getUsers()


// async function getCourseCardsData(){
//     try{
//         const response = await fetch ("http://localhost:3000/coursesCardData");
//         coursesCardData = await response.json();
        
//         myCoursesLoading ();
//         exploreCoursesDisplay();
//     }catch(error){
//         console.log(error);
//     }
//     loadingBox.forEach(element => {
//         element.classList.add("disappear");
//     })
// }
// getCourseCardsData();



// async function getCourseDataBase(){
//     try{
//         const response = await fetch ("http://localhost:3000/coursesDataBase");
//         const returnedFullCourses = await response.json();

//         coursesDataBase = returnedFullCourses[0];
//         showAllTasksFromData()
//     }catch(error){
//         console.log(error);
//     }
//     loadingBox.forEach(element => {
//         element.classList.add("disappear");
//     })
// }
// getCourseDataBase();




// Users data base object

// let users = [
//     {userID : "0001" , username : "demo User" , pass : "12345678" , courses : ["Data mining"] , tasks : [["Sat task"],["Sun task 1" , "Sun task 2"],["Task 12"],["Tue task"],["Wed task"],["Task 14"],["fri"]]},
//     {userID : "0002" , username : "demo User2" , pass : "12345678" , courses : ["Web Development"] , tasks : [[],[],[],[],[],[],[]]}
// ]


// Courses cards data base
// coursesCardData = [
//     {courseID: "1" , name : "Web Development" , desc : "Learn how to make webpages and websites from scratch." , img : "Images/web_dev_course.jpe" , codes : ["CTweb00001" , "CTweb00002" , "CTweb00003"] , usedCodes : []},
//     {courseID: "2", name : "Data Base" , desc : "Learn how to manage data bases with fundemtal concepts of data." , img : "Images/data_base_course.jpe" , codes : ["CTdb00001" , "CTdb00002" , "CTdb00003"] , usedCodes : []},
//     {courseID: "3" , name : "Data mining" , desc : "Learn how to manage data bases with fundemtal concepts of data." , img : "Images/data_mining_course.jpe" , codes : ["CTdm00001" , "CTdm00002" , "CTdm00003"] , usedCodes : []}
// ]

//Courses data base object
// let coursesDataBase = {
//     "Web Development" : [
//     {title: "API" , desc: "Learn how to make an fake API key for learning" , url:"https://www.youtube.com/embed/YgyaWpa_6C8"},
//     {title: "HTML & css basics" , desc: "Learn how to make webpages from scratch." , url:"https://www.youtube.com/embed/LSIlFrB1TZU?si=Nj7cgsyjYcOnBIBD"}
//     ],

//     "Data Base" : [
//     {title: "Intro to DB" , desc: "Introduction to how to solve databases" , url:"https://www.youtube.com/embed/ZixbViadUpg?si=-t9mHQbwEpzL5UVV"},
//     {title: "Query language" , desc: "Learn How to use query language" , url:"https://www.youtube.com/embed/xlkmrA2mFjg?si=ZyeSkW8X4XKD7b7u"}
//     ],

//     "Data mining" : [
//         {title: "Lectures 1&2" , desc: "Intro to data mining" , url: "https://www.youtube.com/embed/wYfStX0ZdIQ?si=35x288iywTmyoXCR"},
//         {title: "Lectures 3&4" , desc: "Intro to data mining" , url: "https://www.youtube.com/embed/jfmtdCl0Tqk?si=jn3LOvoKR1gXhz7o"},
//         {title: "Data Mining Genetic algorithm" , desc: "Lecture 8" , url: "https://www.youtube.com/embed/ccULLQ5J76Q?si=8Sh3rsZT97swa6G2"},
//         {title: "Data Ware House part 1" , desc: "Lecture 9" , url: "https://www.youtube.com/embed/kjmcIk2yTrQ?si=YpGzPBmmi1jD2vB_"},
//         {title: "Data ware house building" , desc: "Lecture 10" , url: "https://www.youtube.com/embed/ihEPxRD85_I?si=3O6geG-RaYAqkm2M"}
//     ]
// }


// Log out script
let logOutBTN = document.getElementById("logOutBTN");
logOutBTN.addEventListener("click" , ()=>{
    if((window.confirm("Are you sure to log out ?")) === true){
        
        async function saveLogoutIndex() {
            try{
                const response = await fetch(`http://localhost:3000/CurruntLoggedInUserIndex/0`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userIndex: -1
        })
      });
            }catch(error){
                console.log(error);
            }
        }
        saveLogoutIndex();
    }
    window.location.href= "auth/login.html";
});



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





// To display courses on HTML
// explore course part
let exploreCoursesContanier = document.getElementById("exploreCoursesContanier");
coursesCardData.forEach(course => {
    let courseCardImported = ` <div class="course-card glass-card">
        <img src="${course.img}" alt="Course_Image">
        <h3>${course.name}</h3>
        <p>${course.desc}</p>
        <button class="addCourseBTN">Add Course</button>
    </div> `
    exploreCoursesContanier.insertAdjacentHTML('beforeend' , courseCardImported);
});
function exploreCoursesDisplay(){
    exploreCoursesContanier.innerHTML = "";
    coursesCardData.forEach(course => {
    let courseCardImported = ` <div class="course-card glass-card">
        <img src="${course.img}" alt="Course_Image">
        <h3>${course.name}</h3>
        <p>${course.desc}</p>
        <button class="addCourseBTN">Add Course</button>
    </div> `
    exploreCoursesContanier.insertAdjacentHTML('beforeend' , courseCardImported);
});
courseCards = document.querySelectorAll(".course-card");
courseCards.forEach(card => {
    card.addEventListener("click", addCourse);
});
}

//My courses part
let curruntUserCoursesContainer = document.getElementById("myCoursesContainer");

function myCoursesLoading (){
    let myCourses = currentLoggenInUser.courses;
    curruntUserCoursesContainer.innerHTML = ""
    coursesCardData.forEach(course => {
    myCourses.forEach(element => {
        if(course.name === element){
            let courseCardImported = ` <div class="course-card glass-card">
                <img src="${course.img}" alt="Course_Image">
                <h3>${course.name}</h3>
                <p>${course.desc}</p>
                <button class="viewCourseBTN">View Course</button>
            </div> `
            curruntUserCoursesContainer.insertAdjacentHTML('beforeend' , courseCardImported);
        }
    });
});
courseCards = document.querySelectorAll(".course-card");
courseCards.forEach(card => {
    card.addEventListener("click", viewCourse);
});
}




// For courses btns
let courseCards = document.querySelectorAll(".course-card");
let playList = document.getElementById("coursePlayList");
let curruntVid = document.getElementById("curruntVid");
let playName = document.getElementById("coursePlayName");
let coursesContanier = document.getElementById("viewCourseContainer");
function viewCourse(event){
    if(event.target.classList.contains("viewCourseBTN")){
        let currentCard = event.target.closest(".course-card");
        let courseTitle = currentCard.querySelector("h3").textContent.trim();
        playName.textContent = courseTitle;
        playList.classList.remove("disappear");
        curruntVid.classList.remove("disappear");
        coursesContanier.classList.remove("disappear");
        let videosForThisCourse = coursesDataBase[courseTitle];
        let existingCards = playList.querySelectorAll(".videoCard");
        existingCards.forEach(card => card.remove());
        videosForThisCourse.forEach((video, index) => {
                let cardHtml = `
                    <div class="videoCard ${index === 0 ? 'active' : ''}" data-video-url="${video.url}">
                        <i class="fa-solid fa-video"></i>
                        <h5>${video.title}</h5>
                        <p>${video.desc}</p>
                    </div>
                `;
                playList.insertAdjacentHTML('beforeend', cardHtml);
            });
            let Curruntvid = document.getElementById("empededVid");
            Curruntvid.setAttribute("src", videosForThisCourse[0].url);
    }
}
courseCards.forEach(card => {
    card.addEventListener("click", viewCourse);
});

// For close button
let closeBTN = document.getElementById("PlayListCloseBTN");
closeBTN.addEventListener("click" , () => {
    if(window.confirm("Course will be closed. Are you sure ?") === true){
        playList.classList.add("disappear");
        curruntVid.classList.add("disappear");
        coursesContanier.classList.add("disappear");
    }
})




// For changing the currunt video video
function changeVideo(event){
    let selected = event.target.closest(".videoCard");
    if(!selected) return;
    let vid = document.getElementById("empededVid");
    let allVideos = document.querySelectorAll(".videoCard");
    allVideos.forEach(video => {
        video.classList.remove("active");
    })
    selected.classList.add("active");
    let src = selected.getAttribute("data-video-url");
    vid.setAttribute("src" , src)
}
playList.addEventListener("click" , changeVideo);


// for minimize button in mobile version
let minBTN = document.getElementById("minimizeButton");
let maxBTN = document.getElementById("maxmize");
minBTN.addEventListener("click" , ()=>{
    playList.classList.add("disappear");
    maxBTN.classList.remove("disappear");
})
maxBTN.addEventListener("click" , ()=>{
    playList.classList.remove("disappear");
    maxBTN.classList.add("disappear");
})


// For adding code popup
let addPopup = document.getElementById("addCoursePOPUP");
let codeInput = document.getElementById("courseCode");
let codeConfirmBTN = document.getElementById("codeConfirmBTN");
let popupContainer = document.getElementById("CoursePOPUPcontainer");
let closePOPUPbtn = document.getElementById("codePOPUPcloseBTN");

let courseTitle = "";
function addCourse(event){
    if(event.target.classList.contains("addCourseBTN")){
        let currentCard = event.target.closest(".course-card");
        courseTitle = currentCard.querySelector("h3").textContent.trim();
        addPopup.classList.remove("disappear")
        popupContainer.classList.remove("disappear")
    }
}
closePOPUPbtn.addEventListener("click" , ()=> {
    addPopup.classList.add("disappear");
    popupContainer.classList.add("disappear");
    codeInput.value = "";
})

courseCards.forEach(card => {
    card.addEventListener("click", addCourse);
});

codeConfirmBTN.addEventListener("click" , ()=>{
    let enteredCode = codeInput.value;
    let codeCheckFor = false;
    let codeCheckForUSED = false;
    coursesCardData.forEach(course => {
        course.usedCodes.forEach(usedcode => {
            if(usedcode === enteredCode){
                codeCheckForUSED = true;
            }
        });
        if(course.name === courseTitle){
            course.codes.forEach(code => {
                console.log(code);
                console.log(enteredCode);
                let courseAlreadyCheck = false;
                if(code === enteredCode && codeCheckForUSED === false){
                    codeCheckFor = true;
                    currentLoggenInUser.courses.forEach(element => {
                        if(courseTitle === element){
                            courseAlreadyCheck = true;
                        }
                    });
                    if(courseAlreadyCheck === false && codeCheckForUSED === false){
                        currentLoggenInUser.courses.push(courseTitle);
                        addPopup.classList.add("disappear");
                        popupContainer.classList.add("disappear");
                        window.alert("Course added succussfully!");
                        myCoursesLoading();
                        // coursesCardData[0].usedcode.push(enteredCode);
                        codeInput.value = "";
                        async function saveNewAddedCourses(){
                            try{
                                const response = await fetch(`http://localhost:3000/users/${currentLoggenInUser.id}` , {
                                    method: "PATCH",
                                    headers: {
                                        "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                        courses: currentLoggenInUser.courses
                                    })
                                })
                            }catch(error){
                                console.log(error);
                            }
                        }
                        saveNewAddedCourses();
                    }else if(codeCheckForUSED === true){
                        window.alert("This code is used before");
                        addPopup.classList.add("disappear");
                        popupContainer.classList.add("disappear");
                        codeInput.value = "";
                    }else{  
                        window.alert("Course already added");
                        addPopup.classList.add("disappear");
                        popupContainer.classList.add("disappear");
                        codeInput.value = "";
                    }
                }
            });
            if(codeCheckFor === false){
                window.alert("Invalid Code");
                addPopup.classList.add("disappear");
                popupContainer.classList.add("disappear");
                codeInput.value = "";
            }
        }
    });
})

// to get the day
const today = new Date();
const dayOfWeek = today.getDay(); // 0 (Sunday) to 6 (Saturday)


// For adding tasks and editing table
let addTaskPOPUP = document.getElementById("taskAdditionPOPUP");
let taskInput = document.getElementById("taskINPUT");
let selectedDayTask = document.getElementById("tasksADDITIONDay");
let taskCancelBTN = document.getElementById("taskCancelBTN");
let taskAddBTN = document.getElementById("taskAdditionBTN");
let editTableBTN = document.getElementById("tableEditBTN");
let userSavedTasks = currentLoggenInUser.tasks;

taskCancelBTN.addEventListener("click" , ()=>{
    addTaskPOPUP.classList.add("disappear");
    taskInput.value = "";
    selectedDayTask.value = 0;
})

editTableBTN.addEventListener("click" , ()=>{
    addTaskPOPUP.classList.remove("disappear");
})


taskAddBTN.addEventListener("click" , ()=> {
    if(taskInput.value.trim() !== ""){ 
        let day = selectedDayTask.value;
        let task = taskInput.value;
        console.log(day);
        let taskPlaceInTable = "";
        let tasksWritten = "";
        let userSavedTasks = currentLoggenInUser.tasks;

        switch (day) {
            case "1":
                taskPlaceInTable = document.getElementById("task1");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day + 5)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                userSavedTasks[0].push(task);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "2":
                taskPlaceInTable = document.getElementById("task2");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }

                userSavedTasks[1].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "3":
                taskPlaceInTable = document.getElementById("task3");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                userSavedTasks[2].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "4":
                taskPlaceInTable = document.getElementById("task4");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                userSavedTasks[3].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "5":
                taskPlaceInTable = document.getElementById("task5");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                userSavedTasks[4].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "6":
                taskPlaceInTable = document.getElementById("task6");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                userSavedTasks[5].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            case "7":
                taskPlaceInTable = document.getElementById("task7");
                tasksWritten = `
                <p> ${task} </p>
                `
                if(dayOfWeek === (+day - 2)){
                    let toDoContainer = document.getElementById("todoTasksInner");
                    let todoTask = `
                        <div class="task">
                            <input type="checkbox">
                            <label>${task}</label>
                        </div>
                    `
                    toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
                }
                userSavedTasks[6].push(task);
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
                taskInput.value = "";
                selectedDayTask.value = 0;
                addTaskPOPUP.classList.add("disappear");
                break;
            default:
                window.alert("Please select a day")
                addTaskPOPUP.classList.add("disappear");
                break;
        }

        async function saveNewTasks() {
            try {
                const response = await fetch(`http://localhost:3000/users/${currentLoggenInUser.id}` , {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          tasks : currentLoggenInUser.tasks
        })
      }); 
            } catch (error) {
                console.log(error);
            }
        }
        saveNewTasks();

    }else{
        window.alert("Cannot add empty tasks!")
        addTaskPOPUP.classList.add("disappear");
    }
    
});

// For loading tasks in the To do list
// day already declared up 

function showAllTasksFromData(){
    let tasksWritten = "";
    let toDoContainer = document.getElementById("todoTasksInner");
    let allTodaytasks = "";
    let taskPlaceInTable = "";
    switch (dayOfWeek) {
        case 0:
            allTodaytasks = currentLoggenInUser.tasks[1];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                <input type="checkbox">
                <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 1:
            allTodaytasks = currentLoggenInUser.tasks[2];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                taskPlaceInTable = document.getElementById("task3");
                tasksWritten = `
                    <p> ${element} </p>
                    `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 2:
            allTodaytasks = currentLoggenInUser.tasks[3];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 3:
            allTodaytasks = currentLoggenInUser.tasks[4];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 4:
            allTodaytasks = currentLoggenInUser.tasks[5];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 5:
            allTodaytasks = currentLoggenInUser.tasks[6];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        
        case 6:
            allTodaytasks = currentLoggenInUser.tasks[0];
            allTodaytasks.forEach(element => {
                let todoTask = `
                <div class="task">
                    <input type="checkbox">
                    <label>${element}</label>
                </div>
                `
                toDoContainer.insertAdjacentHTML('beforeend' , todoTask);
            });
            break;
        default:
            break;
    }
};



// To do display in the table

function displayTable(){

    allTodaytasks = currentLoggenInUser.tasks;
    
        // SAT
        allTodaytasks = currentLoggenInUser.tasks[0];
        taskPlaceInTable = document.getElementById("task1");
        taskPlaceInTable.textContent = "";
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task1");
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });

        // SUN
        taskPlaceInTable = document.getElementById("task2");
        taskPlaceInTable.textContent = "";
        allTodaytasks = currentLoggenInUser.tasks[1];
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task2");
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });
        // MON
        allTodaytasks = currentLoggenInUser.tasks[2];
        taskPlaceInTable = document.getElementById("task3");
        taskPlaceInTable.textContent = "";
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task3");
    
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });
        // TUE
        taskPlaceInTable = document.getElementById("task4");
        taskPlaceInTable.textContent = "";
        allTodaytasks = currentLoggenInUser.tasks[3];
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task4");
            
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });
        // WED
            taskPlaceInTable = document.getElementById("task5");
            taskPlaceInTable.textContent = "";
            allTodaytasks = currentLoggenInUser.tasks[4];
            allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task5");
            taskPlaceInTable.textContent = "";
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });
        // THU
        taskPlaceInTable = document.getElementById("task6");
        taskPlaceInTable.textContent = "";
        allTodaytasks = currentLoggenInUser.tasks[5];
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task6");
            
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });
        // FRI
        taskPlaceInTable = document.getElementById("task7");
        taskPlaceInTable.textContent = "";
        allTodaytasks = currentLoggenInUser.tasks[6];
        allTodaytasks.forEach(element => {
            taskPlaceInTable = document.getElementById("task7");
            
            tasksWritten = `
                <p> ${element} </p>
                `
                taskPlaceInTable.insertAdjacentHTML('beforeend' , tasksWritten);
            });

  
}

    


//For completed tasks

// to do container already declared before

toDoContainer.addEventListener("change" , (event)=>{
    let today = (dayOfWeek + 1) % 7;
    let tasksInToDo = document.querySelectorAll(".task");
    let selectedTask = event.target.closest(".task");
    if (!selectedTask) return;
    let taskIndex = Array.from(toDoContainer.children).indexOf(selectedTask);
    selectedTask.remove();
    currentLoggenInUser.tasks[today].splice(taskIndex,1);
    console.log(currentLoggenInUser.tasks[today][0]);
    console.log(taskIndex);
    displayTable();
    async function editTasksinData(){
        try{
            const response = await fetch(`http://localhost:3000/users/${currentLoggenInUser.id}` ,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    tasks : currentLoggenInUser.tasks
                })
        });

            console.log("test");
        if (!response.ok) {
            console.log("Failed to update user courses");
        }
        }catch(error){
            console.log(error);
        }
    }
    editTasksinData();
})