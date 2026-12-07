// Select elements
const form = document.querySelector("#expense-form");

const title = document.querySelector("#title");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const amount = document.querySelector("#amount");
const errorMessage = document.querySelector("#error");

const expenseList = document.querySelector("#expense-list");

// Store expenses
let expenses = [];
let editIndex = null;

localStorage.getItem("expenses") &&
  (expenses = JSON.parse(localStorage.getItem("expenses")));

const dummyList = document.getElementById("dummy-list");
expenses.forEach((expense) => {
  const item = document.createElement("div");
  item.textContent = `${expense.title} - ${expense.category} - ${expense.date} - ₹${expense.amount}`;
  dummyList.appendChild(item);
});

// Form submit event
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Create expense object
  const expense = {
    title: title.value,
    category: category.value,
    date: date.value,
    amount: Number(amount.value),
  };

  if (editIndex === null) {
    // Add new expense
    expenses.push(expense);
  } else {
    // Update existing expense
    expenses[editIndex] = expense;
    editIndex = null;
  }

  // Store the expenses in localStorage
  localStorage.setItem("expenses", JSON.stringify(expenses));

  // Display expenses
  displayExpenses();

  // Clear form
  form.reset();
});

// Display expenses
function displayExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach((expense, index) => {
    const row = document.createElement("tr");

    // Serial number
    const serialCell = document.createElement("td");
    serialCell.textContent = index + 1;

    // Title
    const titleCell = document.createElement("td");
    titleCell.textContent = expense.title;

    // Category
    const categoryCell = document.createElement("td");
    categoryCell.textContent = expense.category;

    // Date
    const dateCell = document.createElement("td");
    dateCell.textContent = expense.date;

    // Amount
    const amountCell = document.createElement("td");
    amountCell.textContent = "₹" + expense.amount;

    // Actions
    const actionCell = document.createElement("td");

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.addEventListener("click", function () {
      title.value = expense.title;
      category.value = expense.category;
      date.value = expense.date;
      amount.value = expense.amount;

      editIndex = index;
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
      expenses.splice(index, 1);

      displayExpenses();
    });

    // Append buttons
    actionCell.appendChild(editBtn);
    actionCell.appendChild(deleteBtn);

    // Append cells
    row.appendChild(serialCell);
    row.appendChild(titleCell);
    row.appendChild(categoryCell);
    row.appendChild(amountCell);
    row.appendChild(dateCell);
    row.appendChild(actionCell);

    expenseList.appendChild(row);
  });
}
