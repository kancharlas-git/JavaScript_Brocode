//closure = A fuction defined inside of another function, the inner function has access to variables and scope of outer function

function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}

outer();
