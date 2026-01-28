document.addEventListener("DOMContentLoaded", () => {

  const BASE_URL = "https://financeflow-backend2.onrender.com";

  async function post(path, body) {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    return res.json();
  }

  // -------------------------------
  // SIGNUP
  // -------------------------------
  const signupBtn = document.getElementById("signup-btn");
  if (signupBtn) {
    signupBtn.addEventListener("click", async () => {
      const email = document.getElementById("signup-email").value.trim();
      const password = document.getElementById("signup-password").value.trim();

      if (!email || !password) {
        alert("Please enter both email and password.");
        return;
      }

      signupBtn.innerText = "Creating account...";
      signupBtn.disabled = true;

      const data = await post("/signup", { email, password });

      signupBtn.innerText = "Sign Up";
      signupBtn.disabled = false;

      if (data.detail) return alert(data.detail);

      alert("Signup successful!");
      window.location.href = "login.html";
    });
  }

  // -------------------------------
  // LOGIN
  // -------------------------------
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value.trim();

      if (!email || !password) {
        alert("Please enter both email and password.");
        return;
      }

      loginBtn.innerText = "Logging in...";
      loginBtn.disabled = true;

      const data = await post("/login", { email, password });

      loginBtn.innerText = "Log In";
      loginBtn.disabled = false;

      if (!data.token) return alert(data.detail || "Login failed.");

      localStorage.setItem("token", data.token);
      window.location.href = "dashboard.html";
    });
  }

});
