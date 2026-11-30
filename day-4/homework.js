// ************* Student homework ***************
// Create a list of three employee objects. Use `map` to make an array of employee names.


// const employees = [
//     {id: 101, name: 'Pallavi', profile: 'Web Developer'},
//     {id: 202, name: 'Neha', profile: 'Cyber Security'},
//     {id: 303, name: 'Gargi', profile: 'Tester'},
// ];

// Use `map` to make an array of employee names.
// const employeeNames = employees.map(employee => employee.name)

// console.log(employeeNames);


// Use `filter` to make an array containing only active employees.

//  const employees = [
//       { id: 1, title: "Review PR", status: "Active" }, //0
//   { id: 2, title: "Update profile", status: "DONE" }, //1
//   { id: 3, title: "Check the profile", status: "DONE" },
//   { id: 4, title: "", status: "Active" },
// ];

// const activeEmployees = employees.filter(employee => employee.status === "Active");

// console.log(activeEmployees);


// Use `find` to get the employee whose id is 2. Test a missing id as well.


// const employees = [
//   { id: 1, title: "Review PR", status: "Active" }, //0
//   { id: 2, title: "Update profile", status: "DONE" }, //1
//   { id: 3, title: "Check the profile", status: "DONE" },
//   { id: 4, title: "", status: "TODO" },
// ];

// // Test a missing id as well.
// // const employeeId = employees.find(employeeId => employeeId.id === 5); //undefined

// const employeeId = employees.find(employeeId => employeeId.id === 2); // id:2, title: 'update profile', status: 'DONE'.

// console.log(employeeId);


// Use `some` to check whether any employee is a Manager.

// const employees = [
//     {name: "Pallavi", role: "Developer"},
//     {name: "Neha", role: "Manager"},
//     {name: "Sneha", role: "Designer"}
// ];

// const hasManager = employees.some((emp)=> emp.role === "Manager");

// console.log(hasManager);

// Use `every` to check whether every employee has a name.

const employees = [
    {name: "Pallavi", role: "Developer"},
    {name: "Neha", role: "Manager"},
    {name: "Sneha", role: "Designer"}
];

//Check if every employee has a name
const allHaveNames = employees.every(employees => employees.name);

console.log(allHaveNames);


// For each method, write one sentence describing what it returns.

// forEach() method is a built-in array method that executes a provided
// callback function once for each element in an array.