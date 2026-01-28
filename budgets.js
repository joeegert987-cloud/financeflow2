// --------------------------------------
// Load budgets from localStorage
// --------------------------------------
let budgets = JSON.parse(localStorage.getItem("budgets")) || [];

function saveBudgets() {
  localStorage.setItem("budgets", JSON.stringify(budgets));
}

// --------------------------------------
// Calculate spent per category
// --------------------------------------
function calculateSpent(category) {
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
  return transactions
    .filter(t => t.type === "expense" && t.category === category)
    .reduce((sum, t) => sum + t.amount, 0);
}

// --------------------------------------
// Render Budgets
// --------------------------------------
function renderBudgets() {
  const container = document.getElementById("budgetsList");
  container.innerHTML = "";

  budgets.forEach((b, index) => {
    const spent = calculateSpent(b.category);
    const percent = Math.min((spent / b.amount) * 100, 100);

    const card = document.createElement("div");
    card.className = "budget-card";

    card.innerHTML = `
      <h3>${b.category}</h3>
      <p>Budget: <span class="budget-amount">$${b.amount}</span></p>
      <p>Spent: $${spent}</p>

      <div class="budget-progress">
        <div class="budget-fill" style="width: ${percent}%"></div>
      </div>

      <div class="budget-actions">
        <button class="edit-btn" onclick="editBudget(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteBudget(${index})">Delete</button>
      </div>
    `;

    container.appendChild(card);
  });

  renderSummary();
}

// --------------------------------------
// Summary Section
// --------------------------------------
function renderSummary() {
  const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);

  const totalSpent = budgets.reduce(
    (sum, b) => sum + calculateSpent(b.category),
    0
  );

  const remaining = totalBudget - totalSpent;

  document.getElementById("summaryBudget").textContent = `$${totalBudget}`;
  document.getElementById("summarySpent").textContent = `$${totalSpent}`;
  document.getElementById("summaryRemaining").textContent = `$${remaining}`;
}

// --------------------------------------
// Add Budget
// --------------------------------------
document.getElementById("addBudgetBtn").addEventListener("click", () => {
  const category = prompt("Category?");
  if (!category) return;

  const amount = Number(prompt("Budget amount?"));
  if (!amount) return;

  budgets.push({ category, amount });
  saveBudgets();
  renderBudgets();
});

// --------------------------------------
// Edit Budget
// --------------------------------------
function editBudget(index) {
  const b = budgets[index];

  const newCategory = prompt("Category:", b.category);
  if (!newCategory) return;

  const newAmount = Number(prompt("Budget amount:", b.amount));
  if (!newAmount) return;

  budgets[index] = { category: newCategory, amount: newAmount };
  saveBudgets();
  renderBudgets();
}

// --------------------------------------
// Delete Budget
// --------------------------------------
function deleteBudget(index) {
  if (!confirm("Delete this budget?")) return;

  budgets.splice(index, 1);
  saveBudgets();
  renderBudgets();
}

// --------------------------------------
// Initial Render
// --------------------------------------
renderBudgets();
