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
});
coursesTabBTN.addEventListener('click' , function(){
    scheduleTab.classList.add("disappear");
    coursesTab.classList.remove("disappear");
    focusTab.classList.add("disappear");
});
focusTabBTN.addEventListener('click' , function(){
    scheduleTab.classList.add("disappear");
    coursesTab.classList.add("disappear");
    focusTab.classList.remove("disappear");
});

