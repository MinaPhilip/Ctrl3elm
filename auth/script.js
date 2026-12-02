
const API_URL = "http://localhost:3000/users";

const savedUser =
  localStorage.getItem("currentUser") ||
  sessionStorage.getItem("currentUser");

if (savedUser) {
  window.location.href = "../studentDashboard.html";
}

document.querySelectorAll("[data-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.toggle);
    if (!input) return;

    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute(
      "aria-label",
      show ? "Hide password" : "Show password"
    );
  });
});



const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;

    const feedback = document.getElementById("signupFeedback");

    feedback.style.color = "#ffad5c";
    feedback.textContent = "Checking your information...";

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch users");
      }

      const users = await response.json();

      const emailExists = users.some(
  user => user.email?.toLowerCase() === email
);

      if (emailExists) {
        feedback.textContent = "Email is already registered.";
        return;
      }

     const usernameExists = users.some(
  user => user.username?.toLowerCase() === username.toLowerCase()
);

      if (usernameExists) {
        feedback.textContent = "Username is already taken.";
        return;
      }

      const newUser = {
        id: crypto.randomUUID(),
        name: name,
        username: username,
        email: email,
        password: password,
        courses: []
      };

      const signupResponse = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
      });

      if (!signupResponse.ok) {
        throw new Error("Account creation failed");
      }

      feedback.style.color = "#9fe6bd";
      feedback.textContent =
        "Account created successfully! Redirecting to login...";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);

    } catch (error) {
      console.error(error);

      feedback.style.color = "#ff6b6b";
      feedback.textContent =
        "Something went wrong. Please try again.";
    }
  });
}


// login page :) 
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const feedback = document.getElementById("formFeedback");

    feedback.style.color = "#ffad5c";
    feedback.textContent = "Verifying your account...";

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("API connection failed");
      }

      const users = await response.json();

      const user = users.find(
  u =>
    u.email?.toLowerCase() === email &&
    u.password === password
);

      if (!user) {
        feedback.style.color = "#ff6b6b";
        feedback.textContent = "Invalid email or password.";
        return;
      }

      const loggedInUser = {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        courses: user.courses || []
      };

      const rememberMe = document.querySelector(
        'input[name="remember"]'
      );

      localStorage.removeItem("currentUser");
      sessionStorage.removeItem("currentUser");

      if (rememberMe && rememberMe.checked) {
        localStorage.setItem(
          "currentUser",
          JSON.stringify(loggedInUser)
        );
      } else {
        sessionStorage.setItem(
          "currentUser",
          JSON.stringify(loggedInUser)
        );
      }

      feedback.style.color = "#9fe6bd";
      feedback.textContent = "Login successful! Redirecting...";

      setTimeout(() => {
        window.location.href = "../studentDashboard.html";
      }, 1000);

    } catch (error) {
      console.error(error);

      feedback.style.color = "#ff6b6b";
      feedback.textContent =
        "Unable to connect. Please try again.";
    }
  });
}


// forget pass
const forgotLink = document.getElementById("forgotLink");

if (forgotLink) {
  forgotLink.addEventListener("click", (event) => {
    event.preventDefault();

    const feedback = document.getElementById("formFeedback");

    feedback.style.color = "#ffad5c";
    feedback.textContent =
      "Password reset is not available yet.";
  });
}
