import { State } from "./state.js";
export const Storage = {
  save() {
    localStorage.setItem("expenses", JSON.stringify(State.expenses));
  },
  load() {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      try {
        const data = JSON.parse(savedExpenses);
        State.expenses = Array.isArray(data) ? data : [];
      } catch (error) {
        console.log("Error loading expenses:", error);
        State.expenses = [];
      }
    }
  },
};
