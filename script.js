const monthlyBudgetInput = document.querySelector("#monthly-budget");
const savedMonthlyBudget = localStorage.getItem("monthlyBudget");

function formatMonthlyBudget() {
  if (monthlyBudgetInput.value !== "") {
    monthlyBudgetInput.value = Number(monthlyBudgetInput.value).toFixed(2);
    localStorage.setItem("monthlyBudget", monthlyBudgetInput.value);
  }
}

if (savedMonthlyBudget !== null) {
  monthlyBudgetInput.value = savedMonthlyBudget;
  formatMonthlyBudget();
}

monthlyBudgetInput.addEventListener("input", () => {
  localStorage.setItem("monthlyBudget", monthlyBudgetInput.value);
});

monthlyBudgetInput.addEventListener("blur", formatMonthlyBudget);
