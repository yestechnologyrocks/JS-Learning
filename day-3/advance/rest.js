const [firstTask, ...remainingTasks] = [
  "Review PR",
  "Update profile",
  "Delete unwanted file",
];

console.log(firstTask, remainingTasks);

// Guided practice
// Write a `project` object with `name`, `status`, and `owner`.
// Ask her to destructure name and owner, then create a new copy with status changed to ACTIVE.
// Log both original and new status.

const project = {
  name: "Neha",
  status: "DEACTIVE",
  owner: false,
};

// const { name, owner } = project;
// console.log(name, owner);

const newProject = { ...project, status: "ACTIVE" };
console.log(project, newProject);

// Student homework
// Destructure `name` and `role` from an employee object. Log them.

const employee ={
  name: "Neha",
  role: "Developer",
  department: "IT"
};
const {name, role } = employee;

console.log(name);
console.log(role);


// Destructure the first and third items from `const priorities = ['Low', 'Medium', 'High'];`.

const priorities = ['Low', 'Medium', 'High'];

//Here, the second item ("Medium") is skipped 
//using an extra comma in the array destructuring pattern.
const [first, ,third] =  priorities;

console.log(first);
console.log(third);


// Create `newProjects` using spread to add Reports to an existing `projects` array. Prove the old array has not changed.

// const projects = ["Website", "Deshboard", "Mobile App"];

//create a new array using spread
// const newProjects = [...projects, "Reports"];

// console.log("Original projects:", projects);
// console.log("New projects:", newProjects);

//The spread operator (...projects) creates a copy of 
//the existing array and then adds "Reports" to the new array.


// Create a `task` object, then use spread to make a new copy with `status: 'DONE'`. Log both statuses.

const task = {
  id: 1,
  title: "Review PR",
  status: "TODO"
};

//create a copy and update the status
const updatedTask = {
  ...task,
  status: "DONE"
};

console.log("Original status:", task.status);
console.log("Updated status:", updatedTask.status);

// Optional: use rest syntax to put the first project in one variable 
// and all other projects in another array.

const projects = ['Project A', 'Project B', 'Project C', 'Project D'];

const [firstProject, ...otherProjects] = projects;

console.log(firstProject);   // 'Project A'
console.log(otherProjects);  // ['Project B', 'Project C', 'Project D']
