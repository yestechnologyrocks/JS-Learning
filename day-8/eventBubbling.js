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

// On click of Delete button the task should be removed from the list
