 // --------------------------------------
// BASE URL
// --------------------------------------
const BASE_URL = "https://financeflow-backend2.onrender.com";


// --------------------------------------
// SIGNUP
// --------------------------------------
async function signup() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {
        const res = await fetch(`${BASE_URL}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Signup successful! Please log in.");
            window.location.href = "login.html";
        } else {
            alert(data.detail || "Signup failed");
        }

    } catch (err) {
        console.error("Signup error:", err);
        alert("Error connecting to server");
    }
}


// --------------------------------------
// LOGIN
// --------------------------------------
async function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    try {
        const res = await fetch(`${BASE_URL}/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok && data.token) {
            localStorage.setItem("token", data.token);
            window.location.href = "dashboard.html";
        } else {
            alert(data.detail || "Invalid login");
        }

    } catch (err) {
        console.error("Login error:", err);
        alert("Error connecting to server");
    }
}


// --------------------------------------
// LOGOUT
// --------------------------------------
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}
