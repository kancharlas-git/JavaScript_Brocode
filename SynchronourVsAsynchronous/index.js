//synchronous = Executes line by line consecutively in a sequntial manner. code waits for operation to complete

/*asynchronous = Allows multiple operations to be performed concurretnly wihtout waiting
  Does not block the execution flow and allow the program to continue
   (IO Operations, network, requests, fetching data)
   Handled with callbacks/promises/async/await */

///////synchronous code

// setTimeout(() => console.log("Task 1"), 3000);

// console.log("Task 2");
// console.log("Task 3");
// console.log("Task 4");

// console.log(
//   "*****************************************************************************",
// );

///asynchronous code
// function func1(callback) {
//   setTimeout(() => {
//     console.log("Task 1");
//     callback();
//   }, 3000);
// }

// function func2() {
//   console.log("Taks 2");
//   console.log("Taks 3");
//   console.log("Taks 4");
// }

// func1(func2);
// console.log("Runs right away, before Task 1!");

function func1(callback) {
  console.log("task1");
  callback();
}

function func2() {
  console.log("Taks 2");
  console.log("Taks 3");
  console.log("Taks 4");
}

func1(func2);
