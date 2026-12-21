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
  themeToggle: document.querySelector("#theme-toggle"),

expenseList: document.querySelector("#expense-list"),
emptyMessage: document.querySelector("#empty-message"),

  get submitButton() {
    return this.form.querySelector('[type="submit"]');
  },

  nameFilter: document.querySelector("#name-filter"),
  categoryFilter: document.querySelector("#category-filter"),
};

// MVC pattern: Model-View-Controller

// 1) Show the expenses: Table format, total, monthly total, top category
// 2) Add expense/Edit/Delete CRUD: Form with title, amount, category, date
// 3) Filter/Search: Search by title, filter by category
// 4) Validation: Validate form inputs, show error messages
// 5) State management: Keep track of editing state, submission attempts
// 6) Storage: Use localStorage to persist expenses across sessions
// 7) Dark mode: Toggle between light and dark themes

// Model
// 1) Storage: Use localStorage to persist expenses across sessions

// Controller
// 2) Add expense/Edit/Delete CRUD: Form with title, amount, category, date
// 3) Filter/Search: Search by title, filter by category
// 4) Validation: Validate form inputs, show error messages
// 5) State management: Keep track of editing state, submission attempts

// View
// 1) Show the expenses: Table format, total, monthly total, top category
// 4) Validation: Validate form inputs, show error messages
// 7) Dark mode: Toggle between light and dark themes

//  New functionality
// To sort the expenses by name, category, amount, or date,
// we can add a sorting feature to the ExpenseService.
// We can create a new method called sortExpenses that takes a sortBy parameter and sorts the expenses accordingly.

/**
 * -root/
 *   -model/
 *      -storage/
 *
 *   -view/
 *    -ui/
 *    -validation/
 *    -summary/
 *
 *   -controller/
 *  -app/
 *  -handleexpense/CRUD
 *  -handleValidation/Showvalidations->errors
 *  -handleSummary/View operations
 *  -handleDarkMode/toggle light and dark theme
 *
 *
 */
