import { DOM } from "./dom.js";
import { State } from "./state.js";

export const Validation = {
  validate() {
    const title = DOM.title.value.trim();

    const amount = Number(DOM.amount.value);

    const date = DOM.date.value;

    if (title === "") {
      return "Title cannot be empty.";
    }

    if (
      DOM.amount.value.trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return "Amount must be greater than 0.";
    }

    if (date === "") {
      return "Please select a date.";
    }

    return "";
  },
  showError(message) {
    DOM.error.textContent = message;
    DOM.error.style.color = "red";
  },
  clearError() {
    DOM.error.textContent = "";
  },
  checkForm() {
    if (!State.hasTriedToSubmit) {
      return;
    }

    const error = validate();

    if (error !== "") {
      showError(error);
    } else {
      clearError();
    }
  },
};
