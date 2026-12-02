// getting users data from the server 
let users = [];
let curruntUserIndex = "";
let dataCheck = false;
async function getUsers(){
    try{
        const response = await fetch ("http://localhost:3000/users");
        users = await response.json();
        console.log(users);
        dataCheck = true;
        
    }catch(error){
        console.log(error);
    }
}
getUsers();

document.querySelectorAll("[data-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.toggle);
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

let getFormData = {};
const feedback = document.getElementById("formFeedback");
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(loginForm);
    getFormData = Object.fromEntries(formData.entries());
    let adminCheck = false;
    
    if(getFormData.email === "admin@ctrl3elm.test" && getFormData.password === "0admin0"){
      adminCheck = true;
      async function adminIndexcall() {
            try{
                const response = await fetch(`http://localhost:3000/CurruntLoggedInUserIndex/0`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          adminIndex: 0
        })
      });
            }catch(error){
                console.log(error);
            }
        }
        adminIndexcall();
      window.location.href = "../admin.html"
    }
    let emailCheck = false;
    if(adminCheck === false){
      for (let i = 0; i < users.length; i++) {
        console.log(users[i].pass);
        if (users[i].email === getFormData.email){
              if(users[i].pass === getFormData.password){
                curruntUserIndex = i;
                emailCheck = true;
                break;
              }
            }
          }
          async function sendUserIndex() {
            try{
              const response = await fetch(`http://localhost:3000/CurruntLoggedInUserIndex/0`, {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                userIndex: curruntUserIndex
              })
            });
      
            const updatedUser = await response.json();
            console.log(updatedUser);
            }catch(error){
              console.log(error);
            }
          }
          if(emailCheck === false && dataCheck === true){
            feedback.textContent = "Wrong Email or password";
          }else if(dataCheck === false){
            feedback.textContent = "Sorry, Our Service is unavliable right now";
          }else{
            feedback.textContent = "Account found";
            sendUserIndex();
            window.location.href = "../studentDashboard.html"; 
          }    
    }
  });
}




const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const password = document.getElementById("signupPassword").value;
    const feedback = document.getElementById("signupFeedback");
    if (password.length < 8) {
      feedback.style.color = "#ffad5c";
      feedback.textContent = "Your password must contain at least 8 characters.";
      return;
    }
    const formData = new FormData(signupForm);
    getFormData = Object.fromEntries(formData.entries());

    let userNameCheck = true;
    for (let i = 0; i < users.length; i++) {
    if (users[i].username === getFormData.username){
        userNameCheck = false;
        break;
      }
    }
    let newID = +(users[users.length - 1].userID) + 1;
    console.log(newID);
    let newUserData = {
      "userID": newID,
      "name": getFormData.fullName,
      "username": getFormData.username,
      "email": getFormData.email,
      "pass": getFormData.password,
      "status": "Active",
      "courses": [""],
      "tasks": [
        [],
        [],
        [],
        [],
        [],
        [],
        []
      ]
    }

    if(userNameCheck === true && dataCheck === true){
      async function addingNewUser() {
        try{
          const response = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
            "Content-Type": "application/json" 
          },
      body: JSON.stringify(newUserData) 
    });
        }catch(error){
          console.log(error);
        }
      }
      feedback.style.color = "#9fe6bd";
      feedback.textContent = "Account Created !";
      addingNewUser();
      setTimeout(() => {
        window.location.href = "login.html"; 
      }, 1000);
    }else if(dataCheck === false){
      feedback.textContent = "Sorry, Our Service is unavliable right now!";
    }else{
      feedback.textContent = "Username is already used.";
    }

  });
}

const forgotLink = document.getElementById("forgotLink");
if (forgotLink) {
  forgotLink.addEventListener("click", (event) => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    feedback.style.color = "#ffad5c";
    feedback.textContent = "Password reset will be available after connecting your authentication service.";
  });
}
