// APP Module: Event listeners and manage the application
// Controller
import { Storage } from "./storage.js";
import { UI } from "./ui.js";
import { DOM } from "./dom.js";
import { Validation } from "./validation.js";
import { State } from "./state.js";
import { ExpenseService } from "./expenseService.js";
import { Helpers } from "./helper.js";

export const App = {
  handleSubmit(event) {
    event.preventDefault();

    State.hasTriedToSubmit = true;

    const error = Validation.validate();

    if (error) {
      Validation.showError(error);
      return;
    }

    const expense = {
      id: State.editingId !== null ? State.editingId : Date.now(),
      title: DOM.title.value.trim(),
      amount: Number(DOM.amount.value),
      category: DOM.category.value,
      date: DOM.date.value,
    };

    ExpenseService.addOrUpdate(expense);
    
    UI.clearForm();
    UI.render();
  },
  deleteExpense(id) {
    ExpenseService.delete(id);

    // UI.clearFormIfEditing?.();

    // if (State.editingId === null) {
    //   DOM.submitButton.textContent = "Add";
    // }

    UI.render();
  },
  initEvents() {
    // Form submit
    DOM.form.addEventListener("submit", (event) => {
      this.handleSubmit(event);
    });

    // Form validation
    DOM.title.addEventListener("input", () => {
      Validation.checkForm();
    });

    DOM.amount.addEventListener("input", () => {
      Validation.checkForm();
    });

    DOM.date.addEventListener("change", () => {
      Validation.checkForm();
    });
    
    DOM.date.max = Helpers.getDateInYYYYMMDD(new Date());

    // Search
    DOM.search.addEventListener("input", () => {
      UI.render();
    });

    // Category filter
    DOM.categoryFilter.addEventListener("change", () => {
      UI.render();
    });

    DOM.nameFilter.addEventListener("click", () => {
      UI.sortExpenses("name");
    });

    DOM.categoryFilter.addEventListener("click", () => {
      UI.sortExpenses("category");
    });

  },
  init() {
    Storage.load();

    UI.clearForm();

    this.initEvents();

    UI.render();

    UI.init();

    console.log("Expense Tracker initialized successfully!");
  },
};
