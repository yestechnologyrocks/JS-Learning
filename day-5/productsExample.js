// const products = [
//   {
//     id: 1,
//     name: "Wireless Mouse",
//     category: "Electronics",
//     price: 799,
//   },
//   {
//     id: 2,
//     name: "Notebook",
//     category: "Stationery",
//     price: 120,
//   },
//   {
//     id: 3,
//     name: "Water Bottle",
//     category: "Home & Kitchen",
//     price: 499,
//   },
//   {
//     id: 4,
//     name: "Bluetooth Headphones",
//     category: "Electronics",
//     price: 2499,
//   },
//   {
//     id: 5,
//     name: "Running Shoes",
//     category: "Fashion",
//     price: 1999,
//   },
// ];

function addProductInCart(product) {
  return new Promise((resolve, reject) => {
    console.log("Pending State");

    setTimeout(() => {
      const foundProduct = products.find((item) => item.name === product.name);
      if (foundProduct) {
        resolve("The product found");
      } else {
        reject("Not found");
      }
    }, 1000);
  });
}

addProductInCart({ name: "Wireless Mouse" })
  .then((product) => {
    console.log("Fulfilled", product);
  })
  .catch((error) => {
    console.log("Rejected", error);
  })
  .finally(() => {
    // Stop the please wait message
    console.log("All changes are done");
  });

//Guided practice
// Create `getProject(shouldSucceed)`. On true, resolve an object with `name: 'WorkHub'`.
// On false, reject with an Error. Use then to display the name, catch to display a friendly error,
// and finally to log `Request finished`.
const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
  },
  {
    id: 2,
    name: "Notebook",
    category: "Stationery",
    price: 120,
  },
  {
    id: 3,
    name: "Water Bottle",
    category: "Home & Kitchen",
    price: 499,
  },
  {
    id: 4,
    name: "Bluetooth Headphones",
    category: "Electronics",
    price: 2499,
  },
  {
    id: 5,
    name: "Running Shoes",
    category: "Fashion",
    price: 1999,
  },
];

//Creating the Promise
// function getProject(shouldSucceed){
//     return new Promise((resolve, reject) => {
//             if(shouldSucceed) {
//                 resolve({name: 'WorkHub'});
//             } else {
//                 reject("Error is Found");
//             }
//         }
//     );
// }

//Handling the Outcome
// getProject({name:"WorkHub'"})
// .then((shouldSucceed) => {
//   console.log("fullfilled", shouldSucceed);
// })
// .catch((error) => {
//   console.log("Rejected", error);
// })
// .finally(() => {
//   console.log("Request finished")
// })


//************* Student homework *****************

// Explain pending, fulfilled, and rejected in your own words using a real-life example.
//Pending State: The initial state when the async operation (like a timer or fetch() API call)
// has not finished yet.

//Fulfilled: The operation completed successfully, and resolve() was called with the result.
//You catch this using .then().

//Rejected: The operation failed, and reject() was called with an error reason. 
// you catch this using .catch(). 

const orderPizza = new Promise((resolve, reject) => {
  let isKitchenOpen = true ; //change to false to test rejection
  console.log("Pizza is being prepared"); //Pending state starts
   setTimeout(() => {
    if (isKitchenOpen) {
      resolve("Here is your hot Pizza"); //Fulfilled State
    }else {
      reject("Sorry kitchen is closed"); //Rejected state
    }
   }, 2000)
});

//Handling the outcome
// orderPizza
// .then((message) => {
//   console.log(message); //Runs if fulfilled
// })
// .catch((error) => {
//   console.log(error); //Runs if fulfilled
// });


// Create `getWelcomeMessage(shouldSucceed)`. Resolve with `Welcome to WorkHub` when true;
// reject with an Error when false. Handle both outcomes.
// Add a finally block that logs `Finished trying to load message`.
// Change the timeout to 2 seconds. Predict what logs immediately and what logs later.

const getWelcomeMessage = new Promise ((resolve, reject) => {
  let shouldSucceed = true;

  setTimeout(() => {
    if (shouldSucceed) {
      resolve("Welcome to WorkHub");
    } else {
      reject("Not found");
    }
  }, 2000);
});
 
getWelcomeMessage
.then((message) => {
  console.log("fulfilled", message);
})
.catch((error) => {
  console.log("Rejected", error);
})
.finally(() => {
console.log("Finished trying to load message");
});


// Write one sentence: Why should an application handle a rejected Promise?
// Answer: An application must handle a rejected Promise to prevent application 
// crashes, avoid unexpected data states, and deliver a reliable user experience.