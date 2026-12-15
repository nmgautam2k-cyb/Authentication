
const API_BASE = "http://localhost:5000/api";

const adminNameEl = document.getElementById("adminName");
const logoutBtn = document.getElementById("logoutBtn");

function getSavedUser() {
    try {
        return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        return null;
    }
}

const token = localStorage.getItem("token");
const User = getSavedUser();

function redirectToLogin() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "../login.html";
}

async function verifyAdmin() {
    try {
        const res = await fetch(`${API_BASE}/admin/dashboard`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (res.status === 401 || res.status === 403) {
            redirectToLogin();
            return;
        }

        if (!res.ok) {
            console.log("Admin verification failed:", res.status);
            return;
        }

    } catch (error) {
        console.log("Admin verification failed", error);
    }
}

if (!token || !User || User.role !== "admin") {
    redirectToLogin();
} else {
    if (User.name) {
        adminNameEl.textContent = User.name;
    }

    logoutBtn.addEventListener("click", redirectToLogin);

    verifyAdmin();
}
