// Fake users data - for testing only
let users = [
  { name: "Alex Johnson", email: "alex.johnson@example.com", role: "Student", status: "Active", courses: ["Introduction to Programming"] },
  { name: "Maria Garcia", email: "maria.garcia@example.com", role: "Student", status: "Active", courses: ["Web Development Basics"] },
  { name: "David Smith", email: "david.smith@example.com", role: "Instructor", status: "Active", courses: [] },
  { name: "Sarah Wilson", email: "sarah.wilson@example.com", role: "Student", status: "Suspended", courses: [] },
  { name: "James Brown", email: "james.brown@example.com", role: "Student", status: "Pending", courses: [] },
  { name: "Emma Davis", email: "emma.davis@example.com", role: "Student", status: "Active", courses: [] },
];

let allCourses = ["Introduction to Programming", "Web Development Basics", "Data Science Fundamentals"];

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
function showDetails(index) {
  selectedUser = users[index];
  document.getElementById("fullName").value = selectedUser.name;
  document.getElementById("email").value = selectedUser.email;
  document.getElementById("role").value = selectedUser.role;
  document.getElementById("status").value = selectedUser.status;

  // Enrolled courses
  let enrolledDiv = document.getElementById("enrolledCourses");
  enrolledDiv.innerHTML = selectedUser.courses.join(", ") || "No courses yet";

  // Available courses
  let availableDiv = document.getElementById("availableCourses");
  availableDiv.innerHTML = "";
  allCourses.forEach(course => {
    if (!selectedUser.courses.includes(course)) {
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

// Start page
showUsers();
showTab('users');
if (users.length > 0) showDetails(0);
function logout() {

    let confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {
        window.location.href = "login.html";
    }

}