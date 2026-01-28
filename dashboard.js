document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  loadBalance();
});

async function loadBalance() {
  try {
    const response = await fetch("https://financeflow-backend2.onrender.com/balance", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.detail || "Failed to load balance");
      return;
    }

    document.getElementById("balance").innerText = `$${data.balance}`;

  } catch (err) {
    console.error(err);
    alert("Network error loading balance");
  }
}