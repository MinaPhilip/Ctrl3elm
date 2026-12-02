// Getting data from server
let users = [];
let currentLoggenInUser = "";
let coursesCardData = [];
let coursesDataBase = {};
let allCourses = [];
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
        // console.log(logInInfo[0].adminIndex;
        console.log(users);
        allCourses = Object.keys(coursesDataBase);
        if((logInInfo[0].adminIndex) === -1){
            window.location.href = "auth/login.html"
        }


        showUsers();

}catch(error){ 
    console.log(error);
}
}

loadAllData();



// let users = [
//   { name: "Alex Johnson", email: "alex.johnson@example.com", role: "Student", status: "Active", courses: ["Introduction to Programming"] },
//   { name: "Maria Garcia", email: "maria.garcia@example.com", role: "Student", status: "Active", courses: ["Web Development Basics"] },
//   { name: "David Smith", email: "david.smith@example.com", role: "Instructor", status: "Active", courses: [] },
//   { name: "Sarah Wilson", email: "sarah.wilson@example.com", role: "Student", status: "Suspended", courses: [] },
//   { name: "James Brown", email: "james.brown@example.com", role: "Student", status: "Pending", courses: [] },
//   { name: "Emma Davis", email: "emma.davis@example.com", role: "Student", status: "Active", courses: [] },
// ];

// let allCourses = ["Introduction to Programming", "Web Development Basics", "Data Science Fundamentals"];

let selectedUser = null;

// Show tabs on top
function showTab(tabName) {
  let tabs = document.querySelectorAll(".tab");
  tabs.forEach(tab => tab.style.display = "none");
  document.getElementById(tabName).style.display = "block";
}

// Show users in left panel
function showUsers() {
  let list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach((user, index) => {
    let div = document.createElement("div");
    div.textContent = user.name + " - " + user.status;
    div.style.cursor = "pointer";
    div.style.padding = "10px";
    div.style.borderBottom = "1px solid #eee";
    div.onclick = () => showDetails(index);
    list.appendChild(div);
  });
}

// Show user details in right panel
let editedUserIndex = "";
function showDetails(index) {
  selectedUser = users[index];
  editedUserIndex = index;
  document.getElementById("fullName").value = selectedUser.name;
  document.getElementById("email").value = selectedUser.email;
  document.getElementById("status").value = selectedUser.status;

  // Enrolled courses
  let enrolledDiv = document.getElementById("enrolledCourses");
  enrolledDiv.innerHTML = selectedUser.courses.join(", ") || "No courses yet";

  // Available courses
  let availableDiv = document.getElementById("availableCourses");
  availableDiv.innerHTML = "";
  allCourses.forEach(course => {
    if (!selectedUser.courses.includes(course)) {
      if(course === "id") return;
      let btn = document.createElement("button");
      btn.textContent = "Enroll - " + course;
      btn.onclick = () => {
        selectedUser.courses.push(course);
        showDetails(index);
      };
      availableDiv.appendChild(btn);
    }
  });
}

// Search filter
document.getElementById("searchInput").addEventListener("input", (e) => {
  let word = e.target.value.toLowerCase();
  let list = document.getElementById("userList");
  list.innerHTML = "";
  users.forEach((user, index) => {
    if (user.name.toLowerCase().includes(word)) {
      let div = document.createElement("div");
      div.textContent = user.name + " - " + user.status;
      div.style.cursor = "pointer";
      div.style.padding = "10px";
      div.style.borderBottom = "1px solid #eee";
      div.onclick = () => showDetails(index);
      list.appendChild(div);
    }
  });
});


// Saving new changes
let saveBTN = document.getElementById("saveUpdateBTN");
let NewName = document.getElementById("fullName");
let newEmail = document.getElementById("email");
let newStats = document.getElementById("status");
function updateUser(){
  users[editedUserIndex].name = NewName.value;
  users[editedUserIndex].email = newEmail.value;
  users[editedUserIndex].status = newStats.value;

  async function sendUserUpdate() {
      try{
        const response = await fetch(`http://localhost:3000/users/${users[editedUserIndex].id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: users[editedUserIndex].name ,
          email: users[editedUserIndex].email,
          status: users[editedUserIndex].status
        })
      });

      const updatedUser = await response.json();
      console.log(updatedUser);
      }catch(error){
        console.log(error);
      }
    }
  sendUserUpdate();
}
saveBTN.addEventListener("click" , updateUser);



function logout() {

    let confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {
        async function saveLogoutIndex() {
            try{
                const response = await fetch(`http://localhost:3000/CurruntLoggedInUserIndex/0`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          adminIndex: -1
        })
      });
            }catch(error){
                console.log(error);
            }
        }
        saveLogoutIndex();
        window.location.href = "auth/login.html";
    }

}