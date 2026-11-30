// JS Module called as taskAPI.js

export const tasks =[ 
  {id: 1, title: "Review PR", description: "This is task 1",},
  {id: 2, title: "Fix login bug", description: "This is task 2",},
  {id: 3, title: "Write tests", description: "This is task 3",}
];

// export async function fetchData() {
//   const reponse = await fetch(
//     "https://jsonplaceholder.typicode.com/posts?userId=10"
//   );
//   const data = await reponse.json();

//   // {}
//   return data;
// }
// {fetchData: fetchData, add: add, subtract: subtract} is exported as a single object called task

export function getTasks() {
  return tasks;
}

export function addTask(title) {
  const newTask = {
    id: Date.now(),
    title
  };

  tasks.push(newTask);

  return newTask;
}