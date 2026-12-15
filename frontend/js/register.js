const regForm = document.getElementById("regForm");
const msg = document.getElementById("msg");

regForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("pass").value;
  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      msg.textContent = data.message || "Registration failed";
      msg.style.color = "red";
      return;
    }

    msg.textContent = data.message || "Registration successful";
    msg.style.color = "green";

    regForm.reset();

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  } catch (error) {
    msg.textContent = "Unable to connect to server";
    msg.style.color = "red";
    console.log("Register error:", error);
  }
});

