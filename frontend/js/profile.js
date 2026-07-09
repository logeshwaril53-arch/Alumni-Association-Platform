const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}

function parseJwt(token) {
    try {
        return JSON.parse(atob(token.split(".")[1]));
    } catch (error) {
        return null;
    }
}

const user = parseJwt(token);

if (user) {
    document.getElementById("email").innerText = user.email || "N/A";
} else {
    alert("Invalid token. Please login again.");
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

function logout() {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    window.location.href = "login.html";
}