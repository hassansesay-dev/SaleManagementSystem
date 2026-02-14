const form = document.querySelector('.login-form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const role = document.getElementById('role');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!username.value || !password.value || !role.value) {
    alert("❗ Please fill in all fields and select a role.");
    return;
  }

  if (username.value === "admin" && password.value === "admin123" && role.value === "admin") {
    alert("✅ Login successful! Redirecting to Admin Dashboard...");
  } else {
    alert("❌ Invalid username, password, or role. Please try again.");
  }
});
