document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const form = document.getElementById("subtractForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value.trim();
    const description = document.getElementById("description").value.trim();

    try {
      const response = await fetch("https://financeflow-backend2.onrender.com/subtract", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ amount, category, description })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Failed to add expense");
        return;
      }

      alert("Expense added successfully!");
      form.reset();

    } catch (err) {
      console.error(err);
      alert("Network error — please try again");
    }
  });
});