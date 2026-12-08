const monthlyBudgetInput = document.querySelector("#monthly-budget");
const savingsGoalInput = document.querySelector("#savings-goal");
const weeklyBudgetOutput = document.querySelector("#weekly-budget");
const weekBudgetOutputs = document.querySelectorAll(".week-budget");
const weekCards = document.querySelectorAll(".week-card");
const monthlySpendingTotalOutput = document.querySelector("#monthly-spending-total");
const monthlyRemainingBalanceOutput = document.querySelector("#monthly-remaining-balance");
const monthlyPieChart = document.querySelector("#monthly-pie-chart");
const monthlySpentPercentOutput = document.querySelector("#monthly-spent-percent");
const monthlyRemainingPercentOutput = document.querySelector("#monthly-remaining-percent");
const savedMonthlyBudget = localStorage.getItem("monthlyBudget");
const savedSavingsGoal = localStorage.getItem("savingsGoal");

if (savedSavingsGoal !== null) {
  savingsGoalInput.value = savedSavingsGoal;
}

function getWeeklyBudget() {
  const monthlyBudget = Number(monthlyBudgetInput.value);
  const savingsGoal = Number(savingsGoalInput.value);
  return Math.max(0, (monthlyBudget - savingsGoal) / 4);
}

function updateWeekProgress(card) {
  const spendingInput = card.querySelector(".week-spending");
  const progress = card.querySelector("progress");
  const remainingOutput = card.querySelector(".remaining-budget");
  const weeklyBudget = getWeeklyBudget();
  const spending = Number(spendingInput.value);

  if (spendingInput.value !== "" && spending < 0) {
    spendingInput.value = "0";
  }

  const currentSpending = Number(spendingInput.value);
  const percentage = weeklyBudget > 0
    ? (currentSpending / weeklyBudget) * 100
    : currentSpending > 0
      ? Infinity
      : 0;

  progress.value = Math.min(percentage, 100);
  progress.classList.remove("progress-green", "progress-orange", "progress-red");

  if (percentage < 75) {
    progress.classList.add("progress-green");
  } else if (percentage <= 100) {
    progress.classList.add("progress-orange");
  } else {
    progress.classList.add("progress-red");
  }

  if (monthlyBudgetInput.value === "") {
    remainingOutput.textContent = "Remaining: --";
    remainingOutput.classList.remove("overspent");
  } else if (currentSpending > weeklyBudget) {
    remainingOutput.textContent = `Overspent: $${(currentSpending - weeklyBudget).toFixed(2)}`;
    remainingOutput.classList.add("overspent");
  } else {
    remainingOutput.textContent = `Remaining: $${(weeklyBudget - currentSpending).toFixed(2)}`;
    remainingOutput.classList.remove("overspent");
  }
}

function updateMonthlySummary() {
  const totalSpending = Array.from(weekCards).reduce((total, card) => {
    const spendingInput = card.querySelector(".week-spending");
    return total + Number(spendingInput.value || 0);
  }, 0);

  monthlySpendingTotalOutput.value = `$${totalSpending.toFixed(2)}`;

  if (monthlyBudgetInput.value === "") {
    monthlyRemainingBalanceOutput.value = "--";
    monthlySpentPercentOutput.value = "--";
    monthlyRemainingPercentOutput.value = "--";
    monthlyPieChart.style.background = "#e2e8f0";
    monthlyPieChart.setAttribute("aria-label", "Enter a monthly budget to see the chart");
    return;
  }

  const monthlyBudget = Number(monthlyBudgetInput.value);
  const remainingBalance = monthlyBudget - totalSpending;
  monthlyRemainingBalanceOutput.value = remainingBalance < 0
    ? `-$${Math.abs(remainingBalance).toFixed(2)}`
    : `$${remainingBalance.toFixed(2)}`;

  if (monthlyBudget === 0) {
    monthlySpentPercentOutput.value = "--";
    monthlyRemainingPercentOutput.value = "--";
    monthlyPieChart.style.background = "#e2e8f0";
    monthlyPieChart.setAttribute("aria-label", "Percentages are unavailable with a zero monthly budget");
    return;
  }

  const spentPercent = Math.min((totalSpending / monthlyBudget) * 100, 100);
  const displayedSpentPercent = Number(spentPercent.toFixed(1));
  const displayedRemainingPercent = 100 - displayedSpentPercent;
  monthlySpentPercentOutput.value = `${displayedSpentPercent.toFixed(1)}%`;
  monthlyRemainingPercentOutput.value = `${displayedRemainingPercent.toFixed(1)}%`;
  monthlyPieChart.style.background = `conic-gradient(#7c3aed 0 ${spentPercent}%, #c4b5fd ${spentPercent}% 100%)`;
  monthlyPieChart.setAttribute(
    "aria-label",
    `Monthly budget: ${displayedSpentPercent.toFixed(1)}% spent, ${displayedRemainingPercent.toFixed(1)}% remaining`,
  );
}

function updateWeeklyBudget() {
  const weeklyBudget = monthlyBudgetInput.value === ""
    ? "--"
    : getWeeklyBudget().toFixed(2);

  weeklyBudgetOutput.value = weeklyBudget;
  weekBudgetOutputs.forEach((output) => {
    output.value = weeklyBudget;
  });
  weekCards.forEach(updateWeekProgress);
  updateMonthlySummary();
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

weekCards.forEach((card) => {
  const spendingInput = card.querySelector(".week-spending");
  const savedSpending = localStorage.getItem(spendingInput.id);

  if (savedSpending !== null) {
    spendingInput.value = savedSpending;
    updateWeekProgress(card);
    if (spendingInput.value !== savedSpending) {
      localStorage.setItem(spendingInput.id, spendingInput.value);
    }
  }

  spendingInput.addEventListener("input", () => {
    updateWeekProgress(card);
    updateMonthlySummary();
    localStorage.setItem(spendingInput.id, spendingInput.value);
  });

  spendingInput.addEventListener("blur", () => {
    if (spendingInput.value !== "") {
      spendingInput.value = Number(spendingInput.value).toFixed(2);
    }
    updateWeekProgress(card);
    updateMonthlySummary();
    localStorage.setItem(spendingInput.id, spendingInput.value);
  });
});

updateWeeklyBudget();

monthlyBudgetInput.addEventListener("input", () => {
  localStorage.setItem("monthlyBudget", monthlyBudgetInput.value);
  updateWeeklyBudget();
});

monthlyBudgetInput.addEventListener("blur", formatMonthlyBudget);

savingsGoalInput.addEventListener("input", () => {
  if (Number(savingsGoalInput.value) < 0) {
    savingsGoalInput.value = "0";
  }
  localStorage.setItem("savingsGoal", savingsGoalInput.value);
  updateWeeklyBudget();
});

savingsGoalInput.addEventListener("blur", () => {
  if (savingsGoalInput.value !== "") {
    savingsGoalInput.value = Number(savingsGoalInput.value).toFixed(2);
  }
  localStorage.setItem("savingsGoal", savingsGoalInput.value);
  updateWeeklyBudget();
});
