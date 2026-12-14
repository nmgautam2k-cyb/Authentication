const adminNameEl = document.getElementById("adminName");
const logoutBtn = document.getElementById("logoutBtn");

// Retrieve saved user information
function getSavedUser() {
    try {
        return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        return null;
    }
}

const token = localStorage.getItem("token");
const savedUser = getSavedUser();

function redirectToLogin() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "../login.html";
}

if (!token || !savedUser || savedUser.role !== "admin") {
    redirectToLogin();
} else {

    if (savedUser.name) {
        adminNameEl.textContent = savedUser.name;
    }
    
    logoutBtn.addEventListener("click", redirectToLogin);
}
