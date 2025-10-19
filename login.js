// --- Elements ---
console.log("✅ login.js loaded successfully");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// --- Toggle between Login and Register ---
showRegister.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.style.display = "none";
  registerForm.style.display = "block";
});

showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  registerForm.style.display = "none";
  loginForm.style.display = "block";
});

// --- Register logic ---
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!username || !password) {
    alert("Please fill in both fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find((u) => u.username === username)) {
    alert("Username already exists");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please log in.");
  registerForm.reset();

  registerForm.style.display = "none";
  loginForm.style.display = "block";
});

// --- Login logic ---
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    localStorage.setItem("currentUser", username);
    alert("Login successful!");
    window.location.href = "booking.html"; // Navigate to booking page
  } else {
    alert("Invalid credentials. Try again!");
  }
});
