// ---------- State (persists for the current session/tab) ----------
let budgets = [
  {
    id: 1,
    name: "Food & Drink",
    limit: 1000000,
    spentItems: [
      { id: 1, name: "Bakso", amount: 12000, date: "2023-11-06" },
      { id: 2, name: "Bakso", amount: 12000, date: "2023-11-06" },
      { id: 3, name: "Bakso", amount: 12000, date: "2023-11-06" },
      { id: 4, name: "Bakso", amount: 12000, date: "2023-11-06" },
      { id: 5, name: "Bakso", amount: 12000, date: "2023-11-06" },
    ],
  },
  {
    id: 2,
    name: "Food & Drink",
    limit: 1000000,
    spentItems: [],
  },
];

let nextBudgetId = budgets.length + 1;
let nextSpentId =
  budgets.reduce((max, b) => {
    const localMax = b.spentItems.reduce((m, i) => Math.max(m, i.id), 0);
    return Math.max(max, localMax);
  }, 0) + 1;

let currentBudgetId = null;

// ---------- Elements ----------
let backHomeBtn = document.querySelector("#budget-details button.back-home");
let budgetsPage = document.getElementById("budgets");
let budgetDetailsPage = document.getElementById("budget-details");
let addSpentBtn = document.querySelector(".add-spent-btn");
let modalSpentForm = document.getElementById("spent-form");
let closeModalSpentFormBtn = document.querySelector("#spent-form #btn-close");
let modalBudgetForm = document.getElementById("budget-form");
let closeModalBudgetFormBtn = document.querySelector("#budget-form #btn-close");

let budgetForm = document.getElementById("budget-form-form");
let nameBudgetInput = document.getElementById("name-budget");
let amountBudgetInput = document.getElementById("amount-budget");

let spentForm = document.getElementById("spent-form-form");
let nameSpentInput = document.getElementById("name-spent");
let amountSpentInput = document.getElementById("amount-spent");
let dateSpentInput = document.getElementById("date-cost");

// ---------- Helpers ----------
function formatRupiah(amount) {
  return "Rp " + Number(amount).toLocaleString("id-ID");
}

function getSpentTotal(budget) {
  return budget.spentItems.reduce((sum, item) => sum + item.amount, 0);
}

// ---------- Rendering ----------
function renderBudgets() {
  budgetsPage.innerHTML = "";

  budgets.forEach((budget) => {
    const card = document.createElement("div");
    card.className = "budget-card";
    card.dataset.id = budget.id;
    card.innerHTML = `
      <h2 class="budget-name">${budget.name}</h2>
      <p class="budget-amount">${formatRupiah(getSpentTotal(budget))}</p>
      <p class="budget-total">Total ${formatRupiah(budget.limit)}</p>
    `;
    budgetsPage.appendChild(card);
  });

  const addBtn = document.createElement("button");
  addBtn.className = "add-budget-btn";
  addBtn.textContent = "+";
  budgetsPage.appendChild(addBtn);
}

function renderBudgetDetails(budgetId) {
  const budget = budgets.find((b) => b.id === budgetId);
  if (!budget) return;

  budgetDetailsPage.querySelector(".budget-card .budget-name").textContent =
    budget.name;
  budgetDetailsPage.querySelector(".budget-card .budget-amount").textContent =
    formatRupiah(getSpentTotal(budget));
  budgetDetailsPage.querySelector(".budget-card .budget-total").textContent =
    `Total ${formatRupiah(budget.limit)}`;

  const spentContainer = budgetDetailsPage.querySelector(".spent");
  spentContainer.innerHTML = "";

  budget.spentItems.forEach((item) => {
    const el = document.createElement("div");
    el.className = "spent-item";
    el.innerHTML = `
      <div class="spent-item-description">
        <h4>${item.name}</h4>
        <p>${item.date}</p>
      </div>
      <div class="spent-item-amount">
        <p>${formatRupiah(item.amount)}</p>
      </div>
    `;
    spentContainer.appendChild(el);
  });
}

function openBudgetDetails(budgetId) {
  currentBudgetId = budgetId;
  renderBudgetDetails(budgetId);
  budgetsPage.classList.add("hidden");
  budgetDetailsPage.classList.remove("hidden");
}

// ---------- Navigation ----------
backHomeBtn.addEventListener("click", () => {
  currentBudgetId = null;
  budgetDetailsPage.classList.add("hidden");
  budgetsPage.classList.remove("hidden");
});

// klik budget card / tombol tambah budget (event delegation karena kartu dirender ulang)
budgetsPage.addEventListener("click", (e) => {
  if (e.target.closest(".add-budget-btn")) {
    modalBudgetForm.classList.remove("hidden");
    return;
  }

  const card = e.target.closest(".budget-card");
  if (card) {
    openBudgetDetails(Number(card.dataset.id));
  }
});

// modal form spent
addSpentBtn.addEventListener("click", () => {
  modalSpentForm.classList.remove("hidden");
});

// close modal spent form
closeModalSpentFormBtn.addEventListener("click", () => {
  modalSpentForm.classList.add("hidden");
});

// close modal budget form
closeModalBudgetFormBtn.addEventListener("click", () => {
  modalBudgetForm.classList.add("hidden");
});

// ---------- Save: Tambah Budget ----------
budgetForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameBudgetInput.value.trim();
  const amount = Number(amountBudgetInput.value);
  if (!name || !amount) return;

  budgets.push({
    id: nextBudgetId++,
    name,
    limit: amount,
    spentItems: [],
  });

  budgetForm.reset();
  modalBudgetForm.classList.add("hidden");
  renderBudgets();
});

// ---------- Save: Tambah Pengeluaran ----------
spentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (currentBudgetId === null) return;

  const budget = budgets.find((b) => b.id === currentBudgetId);
  if (!budget) return;

  const name = nameSpentInput.value.trim();
  const amount = Number(amountSpentInput.value);
  const date = dateSpentInput.value;
  if (!name || !amount || !date) return;

  budget.spentItems.unshift({
    id: nextSpentId++,
    name,
    amount,
    date,
  });

  spentForm.reset();
  modalSpentForm.classList.add("hidden");
  renderBudgetDetails(currentBudgetId);
  renderBudgets();
});

// ---------- Initial render ----------
renderBudgets();
