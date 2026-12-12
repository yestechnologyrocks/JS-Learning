
# 💰 SpendWise - Expense Tracker

SpendWise is a simple and user-friendly expense tracking application built with Vanilla JavaScript. It helps users record, manage, search, filter, and analyze their daily expenses.

---

## 🚀 Features

### Expense Management
- Add new expenses
- Edit existing expenses
- Delete expenses
- Form validation
- Automatic clearing of form after submission

### Search & Filter
- Search expenses by title
- Filter expenses by category
- Real-time table updates

### Data Persistence
- Save expenses in Local Storage
- Automatically load saved expenses on page refresh

### Summary Dashboard
- Total Expenses
- Current Month Expenses
- Top Spending Category

### User Experience
- Empty state message when no expenses exist
- Dark Mode / Light Mode toggle
- Responsive table layout
- Clean user interface

---

## 📂 Project Structure

```text
SpendWise/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── utils/
│   │   └── currency.js
│   └── features/
│       └── expenses.js
│
└── README.md
```

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Local Storage API

---

## 📸 Main Functionalities

### Add Expense

Users can add:

- Expense Title
- Amount
- Category
- Date

### Edit Expense

Click the **Edit** button to:

- Load expense data into the form
- Update values
- Save changes

### Delete Expense

Click the **Delete** button to:

- Remove expense
- Update summary automatically
- Save changes to Local Storage

### Search Expenses

Search by expense title.

Example:

```text
Search: Food
```

Shows all expenses containing "Food".

### Category Filter

Filter expenses by:

- Food
- Travel
- Shopping
- Entertainment
- Utilities
- Other

---

## 📊 Summary Cards

SpendWise automatically calculates:

### Total Spent

Displays total spending across all expenses.

### This Month

Displays expenses for the current month only.

### Top Category

Displays the category with the highest spending.

Example:

```text
Food (₹12.5K)
```

---

## 🌙 Dark Mode

Users can switch between:

- Light Mode
- Dark Mode

The selected theme updates instantly.

---

## 💾 Local Storage

Expenses are stored in browser Local Storage.

```javascript
localStorage.setItem(
  "expenses",
  JSON.stringify(expenses)
);
```

Saved expenses remain available even after refreshing the page.

---

## ✅ Validations

The application validates:

- Empty title
- Empty date
- Empty amount
- Amount less than or equal to zero

Example:

```text
⚠️ Please enter a valid amount greater than zero.
```

---

## 🎯 Future Improvements

- Expense charts using Chart.js
- Export to CSV
- Sort by amount
- Sort by date
- Budget tracking
- Monthly reports
- Download expense reports

---

## 🧑‍💻 Author

Built as a JavaScript learning project to practice:

- DOM Manipulation
- Event Handling
- Arrays & Objects
- Array Methods
- Form Validation
- Local Storage
- ES Modules
- Dynamic Rendering

---

## 📄 License

This project is open-source and available for learning and educational purposes.