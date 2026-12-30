import { ExpenseService } from "./expenseService.js";
import { DOM } from "./dom.js";
import { formatINRCompact } from "./currency.js";

export const Summary = {
  update() {
    const expenses = ExpenseService.getAll();

    // Total expenses
    const totalSpent = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    DOM.total.textContent = formatINRCompact(totalSpent);

    // Current month expenses
    const today = new Date();

    const monthlyExpenses = expenses.filter((expense) => {
      const [year, month] = expense.date.split("-").map(Number);

      return year === today.getFullYear() && month === today.getMonth() + 1;
    });

    const monthTotal = monthlyExpenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    DOM.monthTotal.textContent = formatINRCompact(monthTotal);

    // Category-wise totals
    const categoryTotals = {};

    expenses.forEach((expense) => {
      const category = expense.category;

      categoryTotals[category] =
        (categoryTotals[category] || 0) + expense.amount;
    });

    // Find top category
    let topCategory = "-";
    let highestAmount = 0;

    for (const category in categoryTotals) {
      if (categoryTotals[category] > highestAmount) {
        highestAmount = categoryTotals[category];
        topCategory = category;
      }
    }

    DOM.topCategory.textContent =
      topCategory === "-"
        ? "-"
        : `${topCategory} (${formatINRCompact(highestAmount)})`;
  },
};
