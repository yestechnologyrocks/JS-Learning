Day 4: Real-world features (storage, filter, validation)
Goal: the app remembers data after refresh, lets users search and filter, and rejects bad input.



// Save and load
function save() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}
expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Filter + search inside render()
const term = searchInput.value.toLowerCase();
const cat = filterSelect.value;
const visible = expenses.filter(exp =>
  (cat === 'All' || exp.category === cat) &&
  exp.title.toLowerCase().includes(term)
);

Checklist
☐ Call save() after every add and delete
☐ Load saved expenses when the page opens
☐ Category dropdown filters the list (change event)
☐ Search box filters by title as you type (input event)
☐ Validation: title cannot be empty, amount must be more than 0, date is required
☐ Show the error in #error in red and clear it once input is valid
☐ Totals still reflect all expenses, not just the filtered ones
☐ Push to GitHub
