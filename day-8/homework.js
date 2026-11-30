// Create an `employees` array with 4 employee objects. Show the count inside:
// 1. **Show employee count**
const empolyees = [
    {id :101, name: "Sita", position: "Developer"},
    {id :102, name: "Geeta", position: "Tester"},
    {id :103, name: "Reddhi", position: "Designer"},
    {id :104, name: "Siddhi", position: "Manager"}
];

console.log("Employee Count:", empolyees.length);

// 2. **Render task titles**

// Create an array with three task objects. Render every task title as an `<li>` inside:
 

// const tasks = [
//     {title: "Complete Homework"},
//     {title: "Exercise"},
//     {title: "Self-care"}
// ];

//   const taskList = document.getElementById("task-list");
// console.log(taskList);
//    tasks.forEach(task => {
//     console.log(task);
//       const li = document.createElement("li");
//       li.textContent = task.title;
//       taskList.appendChild(li);
//     });

// ```html
// <ul id="task-list"></ul>
// ```

// Use `document.createElement()`, `textContent`, and `append()`.

// 3. **Add task through a form**

// Create a form with:

// - Task title input
// - Add Task button
// - Empty `<ul id="task-list"></ul>`

// On form submit:

// - Use `event.preventDefault()`
// - Read and trim the input value
// - Add a task object to the array
// - Re-render the task list
// - Clear the input

// 4. **Validate an empty task title**

// Extend Homework 3. If the student submits an empty or spaces-only task title:

// - Do not add a task
// - Display `Please enter a task title` in:

// ```html
// <p id="form-message" role="status"></p>
// ```

// For a valid task, clear the error message.

// 5. **Mini WorkHub task board**

// Create a small page with:

// - A heading: `WorkHub Tasks`
// - Task count
// - Task-add form
// - Validation message
// - Rendered task list

// const tasks = [];

// const form = document.getElementById("task-form");
// const input = document.getElementById("task-input");
// const taskList = document.getElementById("task-list");
// const count = document.getElementById("task-count");
// const formMessage = document.getElementById("form-message");

// console.log(form);
// console.log(input);
// console.log(taskList);
// console.log("count =",count);
// console.log("formMessage =",formMessage);

// export function renderTasks() {
//   taskList.innerHTML = "";

//   tasks.forEach((task) => {
//     const li = document.createElement("li");
//     li.textContent = task;
//     taskList.appendChild(li);
//   });

//   count.textContent = tasks.length;
// }

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const taskText = input.value.trim();
//   if (taskText ==="") {
//     formMessage.textContent = "Please enter a task.";
//     return;
//   }
//   formMessage.textContent = "";
//   tasks.push(taskText);
//   input.value = "";
//   renderTasks();
// });
// Start with two tasks. The student must be able to add a third task using both the **Add Task** button and the **Enter** key.

// 6. **Task status filter**

// Start with tasks having `TODO` and `DONE` statuses.

// ```js
// const tasks = [
//   { id: 1, title: "Review PR", status: "TODO" },
//   { id: 2, title: "Test login", status: "DONE" },
//   { id: 3, title: "Update dashboard", status: "TODO" }
// ];
// ```

// Add two buttons:

// ```html
// <button id="show-all">All</button>
// <button id="show-todo">TODO</button>
// ```

// Requirements:

// - Clicking **All** shows every task.
// - Clicking **TODO** shows only tasks with status `"TODO"`.
// - Update the visible task count after each filter.
// - Reuse one `renderTasks(tasksToRender)` function.

 const tasks = [
   { id: 1, title: "Review PR", status: "TODO" },
   { id: 2, title: "Test login", status: "DONE" },
   { id: 3, title: "Update dashboard", status: "TODO" }
 ];

const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

const showAllBtn = document.getElementById("show-all");
const showTodoBtn = document.getElementById("show-todo")

export function renderTasks(tasksToRender) {
  taskList.innerHTML ="";

  tasksToRender.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = `${task.title} (${task.status})`;
    taskList.appendChild(li);
  });

  taskCount.textContent = tasksToRender.length;
}

//Show all tasks initially
renderTasks(tasks);

//All button
showAllBtn.addEventListener("click", () => {
  renderTasks(tasks);
});

//TODO button
showTodoBtn.addEventListener("click", () => {
  const todoTasks = tasks.filter(
    (task) => task.status === "TODO"
  );

  renderTasks(todoTasks)
});
