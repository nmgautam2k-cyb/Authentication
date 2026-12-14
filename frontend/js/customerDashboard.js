const API_BASE = "http://localhost:5000/api";

const customerNameEl = document.getElementById("customerName");
const logoutBtn = document.getElementById("logoutBtn");

const token = localStorage.getItem("token");

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

const savedUser = getSavedUser();

function redirectToLogin() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "../login.html";
}

if (!token || !savedUser || savedUser.role !== "customer") {
  redirectToLogin();
} else {
  customerNameEl.textContent = savedUser.name || "Customer";
}

async function verifyCustomerSession() {
  try {
    const res = await fetch(`${API_BASE}/customer/dashboard`, {
      method: "GET",
      credentials:"includes",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401 || res.status === 403) {
      redirectToLogin();
    }
  } catch (error) {
    console.error("Customer session verification error:", error);
  }
}

logoutBtn.addEventListener("click", redirectToLogin);

if (token && savedUser?.role === "customer") {
  verifyCustomerSession();
}
