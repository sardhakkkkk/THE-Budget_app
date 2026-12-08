const monthlyBudgetInput = document.querySelector("#monthly-budget");
const weeklyBudgetOutput = document.querySelector("#weekly-budget");
const weekBudgetOutputs = document.querySelectorAll(".week-budget");
const savedMonthlyBudget = localStorage.getItem("monthlyBudget");

function updateWeeklyBudget() {
  const monthlyBudget = Number(monthlyBudgetInput.value);
  const weeklyBudget = monthlyBudgetInput.value === ""
    ? "--"
    : (monthlyBudget / 4).toFixed(2);

  weeklyBudgetOutput.value = weeklyBudget;
  weekBudgetOutputs.forEach((output) => {
    output.value = weeklyBudget;
  });
}

function formatMonthlyBudget() {
  if (monthlyBudgetInput.value !== "") {
    monthlyBudgetInput.value = Number(monthlyBudgetInput.value).toFixed(2);
    localStorage.setItem("monthlyBudget", monthlyBudgetInput.value);
  }

  updateWeeklyBudget();
}

if (savedMonthlyBudget !== null) {
  monthlyBudgetInput.value = savedMonthlyBudget;
  formatMonthlyBudget();
}
updateWeeklyBudget();

monthlyBudgetInput.addEventListener("input", () => {
  localStorage.setItem("monthlyBudget", monthlyBudgetInput.value);
  updateWeeklyBudget();
});

monthlyBudgetInput.addEventListener("blur", formatMonthlyBudget);
