//Arrow Functions - concise way to write function expression. good for simple functions that you use only once
//(parameters)=>code

const hello = () => console.log("Hello");

hello();

const Hello = (name) => console.log(`Hello ${name}`);

Hello("Bro");

const helloBro = (name) => {
  console.log(`Hello ${name}`);
  comsole.log("Good Morning");
};
