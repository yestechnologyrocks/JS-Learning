// Button is inside the div

const grandparent = document.getElementById("grandparent");

export function handleButtonClick(event) {
  grandparent.addEventListener("click", function (event) {
    alert(event.target.id);
  });
}

// Homework: Add 2 buttons on each task called as Complete and Undo
// When you click on the complete button the message should be shown as the task is completed
// You will add the strikethrough to the task text-decoration: line-through; and vice versa
// const element = document.getElementById("myText");

// // Add strikethrough
// element.style.textDecoration = "line-through";

// // Remove strikethrough
// element.style.textDecoration = "none";

const tasks = [];

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const formMessage = document.getElementById("form-message");

export function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;

    if (task.completed) {
      span.style.textDecoration = "line-through";
    }

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("complete-btn");

    completeBtn.addEventListener("click", () => {
      tasks[index].completed = true;
      formMessage.textContent = `"${task.title}" is completed`;
      renderTasks();
    });

    const undoBtn = document.createElement("button");
    undoBtn.textContent = "Undo";
    undoBtn.classList.add("undo-btn");

    undoBtn.addEventListener("click", () => {
      tasks[index].completed = false;
      formMessage.textContent = `"${task.title}" is not completed`;
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("danger-btn");

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1); //remove task from array
      formMessage.textContent = `"${task.title}" deleted successfully`;
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(undoBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = input.value.trim();

  if (taskText === "") {
    formMessage.textContent = "Please enter a task";
    return;
  }

  tasks.push({
    title: taskText,
    completed: false
  });

  input.value = "";
  formMessage.textContent = "Task added successfully";
  renderTasks();
});

// On click of Delete button the task should be removed from the list
