import { formatINRCompact } from "../utils/currency.js";

// SELECT HTML ELEMENTS
const form = document.querySelector("#expense-form");

const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");

const errorMessage = document.querySelector("#error");
const expenseList = document.querySelector("#expense-list");

const totalDisplay = document.querySelector("#total");
const monthTotalDisplay = document.querySelector("#month-total");
const topCategoryDisplay = document.querySelector("#top-category");

const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#category-filter");

const submitButton = form.querySelector('[type="submit"]');
const emptyMessage = document.querySelector("#empty-message");
const themeToggle = document.querySelector("#theme-toggle");

  // Add click event
  themeToggle.addEventListener("click", () => {

  // Toggle dark class on body
  document.body.classList.toggle("dark");

  // Change button text
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "Light mode";
  } else {
    themeToggle.textContent = "Dark mode";
  }

});

// 2. VARIABLES

let expenses = [];
let editingId = null;

// 3. SAVE AND LOAD EXPENSES

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses() {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
        try {
            const data = JSON.parse(savedExpenses);

            if (Array.isArray(data)) {
                expenses = data;
            } else {
                expenses = [];
            }
        } catch (error) {
            console.log("Could not load saved expenses:", error);
            expenses = [];
        }
    }
}


function updateEmptyState(filteredExpenses) {

    if (filteredExpenses.length === 0) {
        emptyMessage.style.display = "table-row";
        expenseList.appendChild(emptyMessage);
    } else {
        emptyMessage.style.display = "none";
    }

}

// 4. HELPER FUNCTIONS

// Format date for display
function formatDate(date) {
    if (!date) {
        return "";
    }

    const parts = date.split("-");

    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    return new Date(year, month - 1, day).toLocaleDateString("en-IN");
}

  // Delete Expenses

  function deleteExpense(id) {
    // Remove expense from array
    expenses = expenses.filter(function (expense) {
        return expense.id !== id;
    });

    // Save updated expenses
    saveExpenses();

    // Refresh table and summary
    render();
}

// 6. CLEAR FORM

function clearForm() {
    form.reset();

    editingId = null;

  // Reset submit button text
    submitButton.textContent = "Add";
}

// 7. ADD OR UPDATE EXPENSE

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get input values
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    // Clear previous error message
     errorMessage.textContent = "";
     errorMessage.classList.remove("show");

    // Validate required fields
    if (!title || !amountInput.value || !date) {
        errorMessage.textContent = "⚠️ Please fill in all fields.";
        errorMessage.classList.add("show");
        return;
    }

    // Validate amount
    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "⚠️ Please enter a valid amount greater than zero.";
        errorMessage.classList.add("show");
        return;
    }

    // Create expense object
    const expense = {
        id: editingId !== null ? editingId : Date.now(),
        title,
        amount,
        category,
        date
    };


    // Add or update expense
    if (editingId !== null) {
        // Update an existing expense
          const index = expenses.findIndex(
        item => item.id === editingId
    );

    if (index !== -1) {
        expenses[index] = expense;
    }
    } else {
        // Add a new expense
        expenses.push(expense);
    }

    // Save after adding or updating
    saveExpenses();

    // Clear the form and refresh the table
    clearForm();
    render();
});

// 8. DISPLAY EXPENSES

function render() {
    // Remove the old table rows
    expenseList.innerHTML = "";

    // Read the current search and category filter values
    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    // Filter the expenses shown in the table
    const filteredExpenses = expenses.filter(function (expense) {
        const matchesSearch = expense.title.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" || expense.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    updateEmptyState(filteredExpenses);


    // Create one table row for each matching expense
    filteredExpenses.forEach(function (expense, index) {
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
        dateCell.textContent = formatDate(expense.date);

        // Amount
        const amountCell = document.createElement("td");
        amountCell.textContent = formatINRCompact(expense.amount);

        // Action buttons
        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");

        editButton.addEventListener("click", function () {
            titleInput.value = expense.title;
            amountInput.value = expense.amount;
            categoryInput.value = expense.category;
            dateInput.value = expense.date;

            editingId = expense.id;

            submitButton.textContent = "Update Expense";

            clearValidationMessages();
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function () {
            deleteExpense(expense.id);
        });

        // Add buttons to the action cell
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        // Add all cells to the row
        row.appendChild(serialCell);
        row.appendChild(titleCell);
        row.appendChild(categoryCell);
        row.appendChild(dateCell);
        row.appendChild(amountCell);
        row.appendChild(actionCell);

        // Add the row to the table
        expenseList.appendChild(row);
    });

    // Update summary using ALL expenses, not filtered expenses
    updateSummary();
}

// 9. SEARCH AND CATEGORY FILTER

searchInput.addEventListener("input", function () {
    render();
});

categoryFilter.addEventListener("change", function () {
    render();
});

// 11. UPDATE SUMMARY CARDS

function updateSummary() {
    // Total spent across all expenses
    const totalSpent = expenses.reduce(function (sum, expense) {
        return sum + Number(expense.amount);
    }, 0);

    totalDisplay.textContent = formatINRCompact(totalSpent);

    // This month's total
    const today = new Date();

    const currentMonth = today.getMonth() + 1;
    const currentYear = today.getFullYear();

    const monthlyExpenses = expenses.filter(function (expense) {
        const parts = expense.date.split("-");

        const year = Number(parts[0]);
        const month = Number(parts[1]);

        return year === currentYear && month === currentMonth;
    });

    const monthTotal = monthlyExpenses.reduce(function (sum, expense) {
        return sum + Number(expense.amount);
    }, 0);

    monthTotalDisplay.textContent = formatINRCompact(monthTotal);

    // Add up the amount spent in each category
    const categoryTotals = {};

    expenses.forEach(function (expense) {
        const category = expense.category;

        if (categoryTotals[category]) {
            categoryTotals[category] += Number(expense.amount);
        } else {
            categoryTotals[category] = Number(expense.amount);
        }
    });

    // Find the category with the highest total
    let topCategory = "-";
    let highestAmount = 0;

    for (let category in categoryTotals) {
        if (categoryTotals[category] > highestAmount) {
            highestAmount = categoryTotals[category];
            topCategory = category;
        }
    }

    if (topCategory !== "-") {
        topCategoryDisplay.textContent =
            topCategory + " (" + formatINRCompact(highestAmount) + ")";
    } else {
        topCategoryDisplay.textContent = "-";
    }
}

// 12. START THE APPLICATION

// Load saved data first
loadExpenses();

// Clear the form when the page opens
clearForm();

// Display the saved expenses
render();
