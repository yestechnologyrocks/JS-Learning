// Option chaining

// const employee = {
//   name: "Asha",
//   manager: null,
// };
// console.log(employee.manager?.name); // undefiend

// Nullish Coalescing ?? only replaces null or undefined.
// For counts and boolean values, `??` often preserves the real value.

// const managerName = employee.manager?.name ?? "Manager Not assigned";
// console.log(managerName);

const taskCount = 0; //
// if(0) // false
console.log(taskCount || "No Data"); // No Data
console.log(taskCount ?? "No Data"); // 0

//*********** Student homework ****************

// Create a task with nested `assignee` information. First make the shallow-copy
// mistake and observe it. Then fix it using two spread operations.

const task = {
  id: 1,
  title: "Complete Homework",
  assignee: {
    name: "Vidhisha",
    role: "Developer"
  }
};

// Shallow Copy
// const copiedTask = {
//   ...task
// };

// console.log("Before change");
// console.log(task);
// console.log(copiedTask);

//Modify nested object in copiedTask
// copiedTask.assignee.name = "Vidhi";

// console.log("After change");
// console.log(task);
// console.log(copiedTask);

// Then fix it using two spread operations.

//Deeper copy of the nested object
const copiedTask = {
  ...task, //Copies top-level 
  assignee: {
    ...task.assignee //Copies nested
  }
};

// console.log("Before change");
// console.log(task);
// console.log(copiedTask);

//Change nested property in copiedTask
copiedTask.assignee.name = "Vidhi";

// console.log("After change");
// console.log(task);
// console.log(copiedTask);


// Create an employee with `manager: null`. Display the manager name with `?.` and `??`.

// const employee = {
//     id: 303,
//     name: "Neha",
//     manager: null
// }
// console.log(employee.manager?.name);

//safely read the manager's name using '?.' and provide a fallback with '??'
// const managerName = employee.manager?.name ?? "Manager Not assigned";
// console.log(managerName);


// Create another employee with a real manager object. Verify that the same display code
// prints the manager’s name.

// const employee = {id: 102, name: "Neha", manager: {name: "Amit", role: "Manager"} }

// const managerName = employee.manager?.name ?? "Manager Not assigned";

// console.log(managerName);

// Use `0 ?? 'No data'` and `0 || 'No data'`. Write a comment explaining the different result.

// const resultNullish = 0 ?? 'No data'; // Returns: 0
// const resultLogical = 0 || 'No data'; // Returns: 'No data'


// Mini-project: make `updateEmployeeCity(employee, city)` that returns a new employee
// object with only `contact.city` changed.
// Prove the original city remains unchanged.

function updateEmployeeCity(employee, city) {
 return {
  ...employee,
  contact: {
    ...employee.contact,
    city:city
  }
 };
}

const employee = {
  id: 1,
  name: "isha",
  role: "Developer",
  contact: {
    city: "Pune",
    phone: "1234567890"
  }
};

const updatedEmployee = updateEmployeeCity(employee, "Nagpur");

console.log("Original employee:");
console.log(employee);

console.log("Updated employee:");
console.log(updatedEmployee);

console.log("Original city:", employee.contact.city);

console.log("Updated city:", updatedEmployee.contact.city);

// EXPLANATION:
// The nullish coalescing operator (??) only triggers its fallback if the left side 
// is exactly `null` or `undefined`. Because `0` is a valid, defined number, it is returned.
//
// The logical OR operator (||) triggers its fallback for any "falsy" value. 
// Since `0` is considered falsy in JavaScript, the operator skips it and returns 'No data'.
