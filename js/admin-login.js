const API_BASE = "http://localhost:5000/api";

const loginForm = document.getElementById("loginForm");
const loginStatus = document.getElementById("loginStatus");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginStatus.textContent = "";
    loginStatus.className = "login-status";
    loginButton.disabled = true;

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed.");
        }

        loginStatus.textContent = "Login successful. Redirecting...";
        loginStatus.classList.add("success");

        window.location.href = "admin-dashboard.html";

    } catch (error) {
        loginStatus.textContent = error.message;
        loginStatus.classList.add("error");
    } finally {
        loginButton.disabled = false;
    }
});