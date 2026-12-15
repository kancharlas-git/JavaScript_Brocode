//Error = An object that is created to represent the problem that occurs.

//try { } = Encloses code that might potentially cuase an error
//catch { } = Catch and hndle any htown errors from try {}
// finally{} = optional. always executes. used mostly for clean up,closure connecttions,release resources

try {
  console.lag("Hello");
} finally {
  // catch (error) {
  //   console.error(error);
  // }
  console.log("this always executes");
}

console.log("You have reached the end");
