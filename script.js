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
const monthlyCategoryChart = document.querySelector("#monthly-category-chart");
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleIcon = document.querySelector("#theme-toggle-icon");
const themeToggleLabel = document.querySelector("#theme-toggle-label");
const smartTipsList = document.querySelector("#smart-tips-list");
const smartTips = [
  { icon: "🎯", title: "Give your savings a job", text: "Choose a goal, like a game or outing, and set aside a little toward it each week." },
  { icon: "📝", title: "Pause before buying", text: "Wait a day before buying something you do not need right away. You may decide to save instead." },
  { icon: "🥪", title: "Plan a snack", text: "Bring a snack or drink from home to avoid spending extra when you are out." },
  { icon: "🛍️", title: "Make a shopping list", text: "Write down what you need before shopping and try to stick to your list." },
  { icon: "💰", title: "Save a little first", text: "Set aside a small amount when you get money, before deciding what else to spend." },
  { icon: "🔎", title: "Compare prices", text: "Check a few options before buying. The same item may cost less somewhere else." },
  { icon: "📅", title: "Set a weekly limit", text: "Pick a spending limit for the week and check your budget before making plans." },
  { icon: "🎮", title: "Find a free activity", text: "Try a free game, walk, or hangout when you want to have fun without spending." },
  { icon: "🧾", title: "Keep track as you go", text: "Enter spending in your budget soon after you buy something so you know what is left." },
  { icon: "✨", title: "Separate needs and wants", text: "Cover what you need first, then decide how much is okay to spend on extras." },
  { icon: "🔁", title: "Reuse before replacing", text: "Check whether you can repair, refill, or reuse something before buying a new one." },
  { icon: "🏦", title: "Watch small purchases", text: "A few small buys can add up. Review them and choose which ones matter most to you." },
];
const monthlyCategorySummaries = [
  {
    category: "Food",
    color: "#f59e0b",
    totalOutput: document.querySelector("#monthly-food-total"),
    percentOutput: document.querySelector("#monthly-food-percent"),
  },
  {
    category: "Transport",
    color: "#0ea5e9",
    totalOutput: document.querySelector("#monthly-transport-total"),
    percentOutput: document.querySelector("#monthly-transport-percent"),
  },
  {
    category: "Shopping",
    color: "#ec4899",
    totalOutput: document.querySelector("#monthly-shopping-total"),
    percentOutput: document.querySelector("#monthly-shopping-percent"),
  },
];
const savedMonthlyBudget = localStorage.getItem("monthlyBudget");
const savedSavingsGoal = localStorage.getItem("savingsGoal");
const savedTheme = localStorage.getItem("theme");

function showSmartTips() {
  const previousTipIds = localStorage.getItem("smartTipIds")?.split(",") || [];
  const availableTipIds = smartTips
    .map((_, index) => String(index))
    .filter((index) => !previousTipIds.includes(index));

  for (let index = availableTipIds.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [availableTipIds[index], availableTipIds[swapIndex]] = [
      availableTipIds[swapIndex],
      availableTipIds[index],
    ];
  }

  const selectedTipIds = availableTipIds.slice(0, 3);
  smartTipsList.replaceChildren();
  selectedTipIds.forEach((tipId) => {
    const tip = smartTips[Number(tipId)];
    const item = document.createElement("li");
    const icon = document.createElement("span");
    const title = document.createElement("strong");
    const text = document.createElement("span");

    icon.className = "smart-tip-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = tip.icon;
    title.textContent = tip.title;
    text.textContent = tip.text;
    item.append(icon, title, text);
    smartTipsList.appendChild(item);
  });

  localStorage.setItem("smartTipIds", selectedTipIds.join(","));
}

showSmartTips();

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggleIcon.textContent = isDark ? "☀️" : "🌙";
  themeToggleLabel.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
}

setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateDailyStreak() {
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getLocalDateKey(yesterday);
  const lastActiveDate = localStorage.getItem("dailyStreakLastActiveDate");
  const savedStreak = Number(localStorage.getItem("dailyStreakCount"));
  let streak = Number.isInteger(savedStreak) && savedStreak > 0 ? savedStreak : 0;

  if (lastActiveDate !== todayKey) {
    streak = lastActiveDate === yesterdayKey ? streak + 1 : 1;
    localStorage.setItem("dailyStreakCount", String(streak));
    localStorage.setItem("dailyStreakLastActiveDate", todayKey);
  }

  document.querySelector("#daily-streak-count").value = String(streak);
  document.querySelector("#daily-streak-days").textContent = streak === 1 ? "day" : "days";
  document.querySelector("#daily-streak-encouragement").textContent = lastActiveDate === todayKey
    ? "Great job checking in today. See you tomorrow!"
    : streak > 1
      ? "Amazing! Come back tomorrow to keep your streak alive."
      : "Come back tomorrow to start building your streak!";
}

updateDailyStreak();

if (savedSavingsGoal !== null) {
  savingsGoalInput.value = savedSavingsGoal;
}

function getWeeklyBudget() {
  const monthlyBudget = Number(monthlyBudgetInput.value);
  const savingsGoal = Number(savingsGoalInput.value);
  return Math.max(0, (monthlyBudget - savingsGoal) / 4);
}

function updateWeekProgress(card) {
  const spendingInputs = Array.from(card.querySelectorAll(".week-spending"));
  const progress = card.querySelector("progress");
  const remainingOutput = card.querySelector(".remaining-budget");
  const weeklyBudget = getWeeklyBudget();

  spendingInputs.forEach((spendingInput) => {
    if (spendingInput.value !== "" && Number(spendingInput.value) < 0) {
      spendingInput.value = "0";
      localStorage.setItem(spendingInput.id, spendingInput.value);
    }
  });
  const currentSpending = spendingInputs.reduce(
    (total, spendingInput) => total + Number(spendingInput.value || 0),
    0,
  );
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
  const categoryTotals = new Map(
    monthlyCategorySummaries.map(({ category }) => [category, 0]),
  );
  weekCards.forEach((card) => {
    card.querySelectorAll(".week-spending").forEach((spendingInput) => {
      const category = spendingInput.closest(".category-box").dataset.category;
      categoryTotals.set(
        category,
        categoryTotals.get(category) + Number(spendingInput.value || 0),
      );
    });
  });
  const totalSpending = Array.from(categoryTotals.values()).reduce((total, amount) => total + amount, 0);

  monthlySpendingTotalOutput.value = `$${totalSpending.toFixed(2)}`;
  monthlyCategorySummaries.forEach(({ category, totalOutput, percentOutput }) => {
    const categoryTotal = categoryTotals.get(category);
    totalOutput.value = `$${categoryTotal.toFixed(2)}`;
    percentOutput.value = totalSpending > 0
      ? `${((categoryTotal / totalSpending) * 100).toFixed(1)}%`
      : "--";
  });

  if (totalSpending === 0) {
    monthlyCategoryChart.style.background = "var(--chart-empty)";
    monthlyCategoryChart.setAttribute(
      "aria-label",
      "Enter spending amounts to see the category chart",
    );
  } else {
    let startPercent = 0;
    const categorySegments = monthlyCategorySummaries.map(({ category, color }) => {
      const endPercent = startPercent + (categoryTotals.get(category) / totalSpending) * 100;
      const segment = `${color} ${startPercent}% ${endPercent}%`;
      startPercent = endPercent;
      return segment;
    });
    monthlyCategoryChart.style.background = `conic-gradient(${categorySegments.join(", ")})`;
    monthlyCategoryChart.setAttribute(
      "aria-label",
      `Spending by category: ${monthlyCategorySummaries
        .map(({ category }) => `${category} $${categoryTotals.get(category).toFixed(2)}`)
        .join(", ")}`,
    );
  }

  if (monthlyBudgetInput.value === "") {
    monthlyRemainingBalanceOutput.value = "--";
    monthlySpentPercentOutput.value = "--";
    monthlyRemainingPercentOutput.value = "--";
    monthlyPieChart.style.background = "var(--chart-empty)";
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
    monthlyPieChart.style.background = "var(--chart-empty)";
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
    `Monthly budget: ${displayedSpentPercent.toFixed(1)}% spent, ${displayedRemainingPercent.toFixed(1)}% balance`,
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

function migratePreviousSpending(card) {
  const weekNumber = card.dataset.week;
  const savedEntryCount = Number(localStorage.getItem(`week-${weekNumber}-entry-count`));
  const entryCount = Number.isInteger(savedEntryCount) && savedEntryCount > 0
    ? savedEntryCount
    : 1;
  const categoryTotals = new Map([
    ["Food", 0],
    ["Transport", 0],
    ["Shopping", 0],
  ]);

  for (let entryNumber = 1; entryNumber <= entryCount; entryNumber += 1) {
    const suffix = entryNumber === 1 ? "" : `-${entryNumber}`;
    const spending = Number(localStorage.getItem(`week-${weekNumber}-spending${suffix}`) || 0);
    const category = localStorage.getItem(`week-${weekNumber}-category${suffix}`);

    if (categoryTotals.has(category)) {
      categoryTotals.set(category, categoryTotals.get(category) + spending);
    }
  }

  categoryTotals.forEach((total, category) => {
    const spendingInput = card.querySelector(`[data-category="${category}"] .week-spending`);
    if (localStorage.getItem(spendingInput.id) === null && total > 0) {
      localStorage.setItem(spendingInput.id, String(total));
    }
  });
}

weekCards.forEach((card) => {
  migratePreviousSpending(card);

  card.querySelectorAll(".week-spending").forEach((spendingInput) => {
    const savedSpending = localStorage.getItem(spendingInput.id);
    if (savedSpending !== null) {
      spendingInput.value = savedSpending;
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
