// export function renderTasks(taskListElement, tasks) {
//   taskListElement.innerHTML = "";

//   tasks.forEach((task, index) => {
//     const li = document.createElement("li");
//     li.textContent = task.title;
//     taskListElement.appendChild(li);

//     const span = document.createElement("span");
//     span.textContent = task.title;

//     if (task.completed) {
//         span.style.textDecoration = "line-through";
//     }

//     const button = document.createElement("button");
//     button.textContent = "Delete";
//     // const edit = document.createElement("button");
//     // edit.textContent = "Edit";
//     const completeBtn = document.createElement("button");
//     completeBtn.textContent = "Complete";

//     completeBtn.addEventListener("click", () => {
//         tasks[index].completed = `"${task.title}" is completed`;
//         renderTasks();
//     });

//     const undoBtn = document.createElement("button");
//     undoBtn.textContent = "Undo";

//     undoBtn.addEventListener("click", () => {
//         tasks[index].completed = false;
//         formMessage.textContent = `"${task.title}" is not completed`;
//         renderTasks();
//     });

//     li.appendChild(span);
//     li.appendChild(button);
//     li.appendChild(completeBtn);
//     li.appendChild(undoBtn);

//     taskListElement.appendChild(li);
    

//     button.addEventListener("click", (event) => {
//       alert(`Delete button is clicked for task: ${task.title}`);
//     });
//     edit.addEventListener("click", (event) => {
//       alert(`Edit button is clicked for task: ${task.title}`);
//     });
//   });
// }

export function updateTaskCount(countElement, total) {
  countElement.textContent = total;
}
