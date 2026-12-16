// DOM html element references into single object
export const DOM = {
  form: document.querySelector("#expense-form"),

  title: document.querySelector("#title"),
  amount: document.querySelector("#amount"),
  category: document.querySelector("#category"),
  date: document.querySelector("#date"),

  error: document.querySelector("#error"),
  expenseList: document.querySelector("#expense-list"),

  total: document.querySelector("#total"),
  monthTotal: document.querySelector("#month-total"),
  topCategory: document.querySelector("#top-category"),

  search: document.querySelector("#search"),
  categoryFilter: document.querySelector("#category-filter"),

  get submitButton() {
    return this.form.querySelector('[type="submit"]');
  },
};
