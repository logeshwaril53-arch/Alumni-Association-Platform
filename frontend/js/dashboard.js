// dashboard.js

const token = localStorage.getItem("token");

alert("Dashboard Token: " + token);

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

function logout() {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "login.html";
}