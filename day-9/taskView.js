export function renderTasks(taskListElement, tasks) {
  taskListElement.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.title;
    taskListElement.appendChild(li);
    const button = document.createElement("button");
    button.textContent = "Delete";
    const edit = document.createElement("button");
    edit.textContent = "Edit";
    li.appendChild(button);
    li.appendChild(edit);
    button.addEventListener("click", (event) => {
      alert(`Delete button is clicked for task: ${task.title}`);
    });
    edit.addEventListener("click", (event) => {
      alert(`Edit button is clicked for task: ${task.title}`);
    });
  });
}

export function updateTaskCount(countElement, total) {
  countElement.textContent = total;
}
