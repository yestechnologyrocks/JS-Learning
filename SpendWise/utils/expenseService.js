// Model

import { State } from "./state.js";
import { Storage } from "./storage.js";

// CRUD
export const ExpenseService = {
  getAll() {
    return State.expenses;
  },
  addOrUpdate(expense) {
    if (State.editingId !== null) {
      const index = State.expenses.findIndex(
        (item) => item.id === State.editingId
      );

      if (index !== -1) {
        State.expenses[index] = expense;
      }

      State.editingId = null;
    } else {
      State.expenses.push(expense);
    }

    Storage.save();
  },
  delete(id) {
    State.expenses = State.expenses.filter((expense) => expense.id !== id);

    if (State.editingId === id) {
      State.editingId = null;
    }

    Storage.save();
  },
  getFiltered(searchValue, selectedCategory) {
    return State.expenses.filter((expense) => {
      const matchesSearch = expense.title.toLowerCase().includes(searchValue);

      const matchesCategory =
        selectedCategory === "all" || expense.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  },
};
