// UI Module: Display and interact with the user interface
// View
import { DOM } from "./dom.js";
import { State } from "./state.js";
import { Validation } from "./validation.js";
import { ExpenseService } from "./expenseService.js";
import { formatINRCompact } from "./currency.js";
import { Summary } from "./summary.js";
import { App } from "./app.js";
import { Helpers } from "./helper.js";
const themeButton = DOM.themeToggle;
const emptyMessage = DOM.emptyMessage;

export const UI = {
  clearForm() {
    DOM.form.reset();

    State.editingId = null;
    State.hasTriedToSubmit = false;

    DOM.submitButton.textContent = "Add";

    Validation.clearError();
  },
  editExpense(expense) {
    DOM.title.value = expense.title;
    DOM.amount.value = expense.amount;
    DOM.category.value = expense.category;
    DOM.date.value = expense.date;

    State.editingId = expense.id;

    DOM.submitButton.textContent = "Update Expense";

    Validation.clearError();
  },
  render()  {
 
    DOM.expenseList.innerHTML = "";

    const searchValue = DOM.search.value.toLowerCase().trim();
    const selectedCategory = DOM.categoryFilter.value;

    const filteredExpenses = ExpenseService.getFiltered(
      searchValue,
      selectedCategory
    );

     // Empty state
    if (filteredExpenses.length === 0) {

         const row = document.createElement("tr");
        row.classList.add("empty-row");

        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = "No expenses yet. Add your first Expenses!";

        row.appendChild(cell);
        DOM.expenseList.appendChild(row);
        // emptyMessage.style.display = "table-row";
    } else {

    filteredExpenses.forEach((expense, index) => {
      const row = document.createElement("tr");

      const serialCell = document.createElement("td");
      serialCell.textContent = index + 1;

      const titleCell = document.createElement("td");
      titleCell.textContent = expense.title;

      const categoryCell = document.createElement("td");
      categoryCell.textContent = expense.category;

      const amountCell = document.createElement("td");
      amountCell.textContent = formatINRCompact(expense.amount);

      const dateCell = document.createElement("td");
      dateCell.textContent = Helpers.formatDate(expense.date);

      const actionCell = document.createElement("td");

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.classList.add("edit-btn");

      editBtn.addEventListener("click", () => {
        this.editExpense(expense);
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener("click", () => {
        App.deleteExpense(expense.id);
      });

      actionCell.append(editBtn, deleteBtn);

      row.append(
        serialCell,
        titleCell,
        categoryCell,
        amountCell,
        dateCell,
        actionCell
      );

      DOM.expenseList.appendChild(row);
    });
  }
    Summary.update();
  },
  sortExpenses(sortBy) {
    const expenses = ExpenseService.getAll();

    // If alphabets, sort by name or category; if numbers, sort by amount; if dates, sort by date
    // If numbers, sort by amount; if dates, sort by date
    const sortedExpenses = [...expenses].sort((a, b) => {
      if (sortBy === "name") {
        return a.title.localeCompare(b.title);
      } else if (sortBy === "category") {
        return a.category.localeCompare(b.category);
      } else if (sortBy === "amount") {
        return a.amount - b.amount;
      } else if (sortBy === "date") {
        return new Date(a.date) - new Date(b.date);
      }
    });

    DOM.expenseList.innerHTML = "";

    sortedExpenses.forEach((expense, index) => {
      const row = document.createElement("tr");

      const serialCell = document.createElement("td");
      serialCell.textContent = index + 1;

      const titleCell = document.createElement("td");
      titleCell.textContent = expense.title;

      const categoryCell = document.createElement("td");
      categoryCell.textContent = expense.category;

      const amountCell = document.createElement("td");
      amountCell.textContent = formatINRCompact(expense.amount);

      const dateCell = document.createElement("td");
      dateCell.textContent = Helpers.formatDate(expense.date);

      const actionCell = document.createElement("td");

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.classList.add("edit-btn");

      editBtn.addEventListener("click", () => {
        this.editExpense(expense);
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener("click", () => {
        App.deleteExpense(expense.id);
      });

      actionCell.append(editBtn, deleteBtn);

      row.append(
        serialCell,
        titleCell,
        categoryCell,
        amountCell,
        dateCell,
        actionCell
      );

      DOM.expenseList.appendChild(row);
    });
  },

themeToggle() {
    const body = document.body;
    const currentTheme = body.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    body.setAttribute("data-theme", newTheme)
    themeButton.textContent = newTheme === "light" ? "Dark Mode" : "Light Mode";
},

init() {
themeButton.addEventListener("click", () => {
    this.themeToggle();
  });
}
};
