// Fetch function in JS

async function fetchData() {
  const reponse = await fetch(
    "https://jsonplaceholder.typicode.com/post?userId=10"
  );
  if (reponse.status === 200) {
    console.log("Data fetched successfully");
  } else if (reponse.status === 404) {
    console.log("Data not found");
  }
  //   console.log(reponse);
}
// fetchData();

// HTTP codes:
// 200 - OK
// 201 - Resource Created successfully
// 400 - Invalid or Bad request
// 401: Unauthorized
// 403 - Forbidden
// 404 - Not Found
// 500 - Not Implemented/ Server side failure
// 501 - Server Error
// 301 - Redirect

async function getTasks() {
  try {
    const reponse = await fetch(
      "https://jsonplaceholder.typicode.com/photos?albumId=1"
    );
    console.log(await reponse.json());
  } catch (error) {
    console.log("Error fetching data");
  }
}
getTasks();

// Student homework
// Write a table in your notes for 200, 201, 404, and 500 with a plain-English meaning.
// 200 - OK (all good)
 // 201 - Resource Created Successfully
 // 404 - Page Not Found
 // 500 - Server Side Failure


// Create `getProject(id)` that checks response.ok before returning the Response.

console.log("Hello")
async function getProject(id) {
  const response = await fetch (`https://jsonplaceholder.typicode.com/posts?userId=${id}`
);

if (response.ok) {
  console.log("Data fetched Successfully");
}else if (response.satatus === 400) {
  console.log("Data Not Found");
}
console.log(await response);
return response;
}


// In a `try/catch`, log the status and a friendly message for a failed id.
async function loadProject() {
  try {
    const response = await getProject(10);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}
loadProject();


// Why can a fetch Promise resolve even when the API returns 404?

// Answer => A fetch() promise resolves even during a 404 error
//  because the network transation completed successfully.
// The javascript fetch() API is designed to measure the success
// of the network communication, not the semantic business logic 
// of your application or the spacific HTTP status code returned
// by the server.
// As long as the browser can contact the server, send the request 
// headers, and receive an HTTP response back, the underlying 
// technical request was successful. 