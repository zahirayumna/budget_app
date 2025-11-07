let backHomeBtn = document.querySelector("#budget-details button.back-home");
let budgetsPage = document.getElementById("budgets");
let budgetDetailsPage = document.getElementById("budget-details");
let budgetCards = document.querySelectorAll("#budgets .budget-card");
let addSpentBtn = document.querySelector(".add-spent-btn");
let modalSpentForm = document.getElementById("spent-form");
let closeModalSpentFormBtn = document.querySelector("#spent-form #btn-close");
let addBudgetBtn = document.querySelector("#budgets button");
let modalBudgetForm = document.getElementById("budget-form");
let closeModalBudgetFormBtn = document.querySelector("#budget-form #btn-close");

// Klik tombol halaman utama
backHomeBtn.addEventListener("click", () => {
  budgetDetailsPage.classList.add("hidden");
  budgetsPage.classList.remove("hidden");
});

// nama pencarian foreach itu bebas asal sama waktu di eventlistener
// klik budget card
budgetCards.forEach((card) => {
  card.addEventListener("click", () => {
    budgetsPage.classList.add("hidden");
    budgetDetailsPage.classList.remove("hidden");
  });
});

// modal form spent
addSpentBtn.addEventListener("click", () => {
  modalSpentForm.classList.remove("hidden");
});

// close modal spent form
closeModalSpentFormBtn.addEventListener("click", () => {
  modalSpentForm.classList.add("hidden");
});

// show modal budget form
addBudgetBtn.addEventListener("click", () => {
  modalBudgetForm.classList.remove("hidden");
});

// close modal budget form
closeModalBudgetFormBtn.addEventListener("click", () => {
  modalBudgetForm.classList.add("hidden");
});

localStorage.setItem("nama", "zahiruy");
