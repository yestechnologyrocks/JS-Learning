// Select elements
const form = document.querySelector("#expense-form");

const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");

const errorMessage = document.querySelector("#error");

const expenseList = document.querySelector("#expense-list");

const totalDisplay = document.querySelector("#total");
const monthTotalDisplay = document.querySelector("#month-total");
const topCategoryDisplay = document.querySelector("#top-category")

const searchInput = document.querySelector("#search");
const categoryFilter = document.querySelector("#category-filter");

const submitButton = form.querySelector('[type="submit"]');

//Store expenses
let expenses = [];

//Store editing expense ID
let editingId = null;

//Check whether user has submitted the form
let hasTriedToSubmit = false;

//Save and Load expenses
//Save expenses
function saveExpenses() {

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

//Load expenses
function loadExpenses() {

    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
        try {
            const data = JSON.parse(savedExpenses);
            expenses = Array.isArray(data) ? data : [];
        } catch (error) {
            console.log("Error loading expenses:", error);
            expenses = [];
        }

    }

}

//Format currency
function formatCurrency(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Format Date
function formatDate(date) {

    const parts = date.split("-");

    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    return new Date(year, month - 1, day).toLocaleDateString("en-IN");
}

// Check form validation
function validateForm() {

    const title = titleInput.value.trim();

    const amount = Number(amountInput.value);

    const date = dateInput.value;


    if (title === "") {

        return "Title cannot be empty.";

    }

    if (
        amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        return "Amount must be greater than 0.";

    }

    if (date === "") {

        return "Please select a date.";

    }

    return "";

}

// Show error
function showError(message) {

    errorMessage.textContent = message;

    errorMessage.style.color = "red";

}

// Clear error
function clearError() {

    errorMessage.textContent = "";

}

function checkForm() {

    if (!hasTriedToSubmit) {
        return;
    }

    const error = validateForm();

    if (error !== "") {

        showError(error);

    } else {

        clearError();

    }

}


// Check title while typing
titleInput.addEventListener("input", checkForm);

// Check amount while typing
amountInput.addEventListener("input", checkForm);

// Check date while changing
dateInput.addEventListener("change", checkForm);

// Form submit event
form.addEventListener("submit", function (event) {

    event.preventDefault();

    hasTriedToSubmit = true;

    // Check validation
    const error = validateForm();

    if (error !== "") {

        showError(error);

        return;

    }

    // Create expense object
    const expense = {

        id: editingId !== null ? editingId : Date.now(),

        title: titleInput.value.trim(),

        amount: Number(amountInput.value),

        category: categoryInput.value,

        date: dateInput.value

    };


    // Check whether editing or adding
    if (editingId !== null) {

        // Update existing expense
        for (let i = 0; i < expenses.length; i++) {

            if (expenses[i].id === editingId) {

                expenses[i] = expense;

                break;

            }

        }

        editingId = null;

    } else {

        // Add new expense
        expenses.push(expense);

    }


    // Save expenses
    saveExpenses();

    // Clear form
    clearForm();

    // Display expenses
    render();

});

function clearForm() {
    form.reset();
    titleInput.value = "";

    amountInput.value = "";

    categoryInput.value = "";

    dateInput.value = "";

    editingId = null;

    hasTriedToSubmit = false;

    submitButton.textContent = "Add";

    clearError();

}


// Display all expenses from the array
function render() {

    // Clear old table data
    expenseList.innerHTML = "";

    // Get search value
    const searchValue = searchInput.value.toLowerCase().trim();

    //Get selected category
    const selectedCategory = categoryFilter.value;

    //Filter expenses
    const filteredExpenses = expenses.filter(function (expense) {

        //Check title
        const matchesSearch = expense.title
            .toLowerCase()
            .includes(searchValue);

        // Check category
        const matchesCategory = selectedCategory === "all" ||
            expense.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
    //Display filtered expenses
    filteredExpenses.forEach((expense, index) => {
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
        amountCell.textContent = formatCurrency(expense.amount);

        // Action buttons
        const actionCell = document.createElement("td");


        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", function () {

            titleInput.value = expense.title;
            amountInput.value = expense.amount;
            categoryInput.value = expense.category;
            dateInput.value = expense.date;

            editingId = expense.id;

            submitButton.textContent = "Update Expense";

            clearError();

        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function () {
            deleteExpense(expense.id);
        });

        // Append buttons
        actionCell.append(editBtn, deleteBtn);

        // // Append all cells to row
        row.append(serialCell,
            titleCell,
            categoryCell,
            amountCell,
            dateCell,
            actionCell
        );

        expenseList.appendChild(row);

    });

    // Update summary cards
    updateSummary();

}

// Add search Event
searchInput.addEventListener("input", function () {

    render();

});

// Add category filter Event
categoryFilter.addEventListener("change", function () {
    //change event runs when the user selects a different category.
    render();

});

//Delete expense 
function deleteExpense(id) {

    expenses = expenses.filter(function (expense) {
        return expense.id !== id;
    });

    // Exit edit mode if the edited expense is deleted
    if (editingId === id) {

        clearForm();

    }

    // Save updated expenses
    saveExpenses();

    render();
}


// Update Summary
function updateSummary() {

    // total spent
    const totalSpent = expenses.reduce(function (sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalDisplay.textContent = formatCurrency(totalSpent);


    // Calculate this month total
    const today = new Date();

    const currentMonth = today.getMonth() + 1;
    const currentYear = today.getFullYear();

    // Filter current month expenses
    const monthlyExpenses = expenses.filter(function (expense) {

        const expenseDate = expense.date.split("-");

        const year = Number(expenseDate[0]);
        const month = Number(expenseDate[1]);

        return year === currentYear && month === currentMonth;

    });

    // Calculate monthly total
    const monthTotal = monthlyExpenses.reduce(function (sum, expense) {

        return sum + expense.amount;

    }, 0);

    monthTotalDisplay.textContent = formatCurrency(monthTotal);

    // Calculate category totals
    const categoryTotals = {};

    expenses.forEach(function (expense) {

        const category = expense.category;

        if (categoryTotals[category]) {

            categoryTotals[category] += expense.amount;

        } else {

            categoryTotals[category] = expense.amount;

        }

    });

    // Find top category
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
            topCategory + " (" + formatCurrency(highestAmount) + ")";

    } else {

        topCategoryDisplay.textContent = "-";

    }
}

loadExpenses();

//Clear the form when
clearForm();

// Initial rendering
render();