document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
    return;
  }

  loadHistory(token);
});

async function loadHistory(token) {
  try {
    const response = await fetch(`http://127.0.0.1:8000/history?token=${token}`, {
      method: "GET"
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.detail || "Failed to load history");
      return;
    }

    console.log("HISTORY RESPONSE:", data);

    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    // Backend returns: { history: [...] }
    const history = data.history || [];

    history.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("transaction-item");

      div.innerHTML = `
        <span class="type ${item.type === 'income' ? 'income' : 'expense'}">
          ${item.type.toUpperCase()}
        </span>
        <span class="amount">$${item.amount}</span>
        <span class="category">${item.category}</span>
        <span class="description">${item.description || ''}</span>
        <span class="timestamp">${item.timestamp}</span>
      `;

      list.appendChild(div);
    });

  } catch (err) {
    console.error(err);
    alert("Network error loading history");
  }
}