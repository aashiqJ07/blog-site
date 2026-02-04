window.onload = () => {
  const email = getCookie("email");
  const password = getCookie("password");

  if (email && password && !sessionStorage.getItem("loggedInUser")) {
    // Attempt auto-login
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(user => user.email === email && user.password === password);
    if (foundUser) {
      sessionStorage.setItem("loggedInUser", email);
      window.location.href = "upload.html";
    }
  }
};

// Helper to set cookies
function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

// Helper to get cookie by name
function getCookie(name) {
  const cookieArr = document.cookie.split("; ");
  for (let cookie of cookieArr) {
    const [key, val] = cookie.split("=");
    if (key === name) return decodeURIComponent(val);
  }
  return null;
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Fetch registered users from localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(user => user.email === email && user.password === password);

  if (foundUser) {
    // Create session
    sessionStorage.setItem("loggedInUser", foundUser.email);

    // Store credentials in cookies
    setCookie("email", foundUser.email, 7); // Expires in 7 days
    setCookie("password", foundUser.password, 7);

    alert("Login successful!");
    window.location.href = "upload.html";
  } else {
    alert("Invalid email or password.");
  }
});


// Registration Logic
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    const user = { name, email, password };

    localStorage.setItem("blogbox_user", JSON.stringify(user));
    document.cookie = `blogbox_user=${email}; max-age=86400; path=/`;
    sessionStorage.setItem("isLoggedIn", false);

    alert("Registration successful! Redirecting to login...");
    window.location.href = "login.html";
  });
}

// auth.js

// LOGIN FUNCTION
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];

      const matchedUser = users.find(
        (user) => user.email === email && user.password === password
      );

      if (matchedUser) {
        // Set session
        sessionStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
        // Set cookie (expires in 1 hour)
        document.cookie = `loggedInEmail=${matchedUser.email}; max-age=3600; path=/`;

        alert("Login successful!");
        window.location.href = "upload.html"; // REDIRECT to upload
      } else {
        alert("User not found or wrong credentials. Please register or try again.");
      }
    });
  }
});


