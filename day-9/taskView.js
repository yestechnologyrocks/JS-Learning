export function renderTasks(taskListElement,tasks) {
    taskListElement.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task.title;
        taskListElement.appendChild(li);
    });
}

export function updateTaskCount(countElement, total) {
    countElement.textContent = total;
}