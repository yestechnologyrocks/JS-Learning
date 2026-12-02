// DRY: Don not Repeat Yourself
// {fetchData} is called as named import
// export all functions from taskAPI.js as a single object called task
// import * as task from "./taskAPI.js";
// import { loadTasks } from "../day-6/pathsInFetch.js";
// import { add, subtract } from "./utils.js";
// import { formManagement } from "../day-8/form.js";
// formManagement();
// import {initializeTasks} from "../day-8/form.js";
// initializeTasks();
// import { renderTasks } from "../day-8/homework.js";
// renderTasks();

import { getTasks, addTask } from "./taskAPI.js";
import { updateTaskCount } from "./taskView.js";
 import { renderTasks } from "../day-8/eventBubbling.js";
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const formMessage = document.getElementById("form-message");
import { handleButtonClick } from "../day-8/eventBubbling.js";

function renderBoard() {
  const tasks = getTasks();

  renderTasks(taskList, tasks);
  updateTaskCount(taskCount, tasks.length);
}

renderBoard();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (title === "") {
    formMessage.textContent = "Task title is required.";
    return;
  }

  addTask(title);

  formMessage.textContent = "Task added successfully.";
  input.value = "";

  renderBoard();
});

// loadTasks();

handleButtonClick();
renderTasks();