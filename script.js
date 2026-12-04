const STORAGE_KEY = "studentExpenseTracker.expenses";

const form = document.getElementById("expenseForm");
const nameInput = document.getElementById("expenseName");
const amountInput = document.getElementById("expenseAmount");
const categoryInput = document.getElementById("expenseCategory");
const dateInput = document.getElementById("expenseDate");
const filterInput = document.getElementById("categoryFilter");
const expenseList = document.getElementById("expenseList");
const emptyState = document.getElementById("emptyState");
const formMessage = document.getElementById("formMessage");

let expenses = loadExpenses();
dateInput.value = new Date().toISOString().slice(0, 10);

function loadExpenses() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 2
  }).format(value);
}

function updateSummary() {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  document.getElementById("totalSpent").textContent = formatMoney(total);
  document.getElementById("transactionCount").textContent = expenses.length;
  document.getElementById("averageSpent").textContent =
    formatMoney(expenses.length ? total / expenses.length : 0);
}

function renderExpenses() {
  const selectedCategory = filterInput.value;
  const visibleExpenses = expenses
    .filter(item => selectedCategory === "All" || item.category === selectedCategory)
    .sort((a, b) => b.date.localeCompare(a.date));

  expenseList.innerHTML = "";
  emptyState.hidden = visibleExpenses.length > 0;

  visibleExpenses.forEach(item => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;

    const categoryCell = document.createElement("td");
    const categoryTag = document.createElement("span");
    categoryTag.className = "category";
    categoryTag.textContent = item.category;
    categoryCell.appendChild(categoryTag);

    const dateCell = document.createElement("td");
    dateCell.textContent = item.date;

    const amountCell = document.createElement("td");
    amountCell.className = "amount";
    amountCell.textContent = formatMoney(item.amount);

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${item.name}`);
    deleteButton.addEventListener("click", () => deleteExpense(item.id));
    actionCell.appendChild(deleteButton);

    row.append(nameCell, categoryCell, dateCell, amountCell, actionCell);
    expenseList.appendChild(row);
  });

  updateSummary();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!name || !Number.isFinite(amount) || amount <= 0 || !date) {
    formMessage.textContent = "Please enter a valid name, amount and date.";
    return;
  }

  expenses.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    amount,
    category: categoryInput.value,
    date
  });

  saveExpenses();
  renderExpenses();
  form.reset();
  dateInput.value = new Date().toISOString().slice(0, 10);
  formMessage.textContent = "Expense added successfully.";
  nameInput.focus();
});

function deleteExpense(id) {
  expenses = expenses.filter(item => item.id !== id);
  saveExpenses();
  renderExpenses();
  formMessage.textContent = "Expense deleted.";
}

filterInput.addEventListener("change", renderExpenses);
renderExpenses();
