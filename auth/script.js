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

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    feedback.textContent = "Form looks good — connect your authentication backend to sign in.";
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
    feedback.style.color = "#9fe6bd";
    feedback.textContent = "Details look good — connect your authentication backend to create the account.";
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
