let student = 30;

// let student1 = student + 1;
// let student2 = student - 2;
// let student3 = student * 3;
// let student4 = student / 4;
// let student5 = student ** 2;
// let student6 = student % 3;

// console.log(student1);
// console.log(student2);
// console.log(student3);
// console.log(student4);
// console.log(student5);
// console.log(student6);

student += 1;
student -= 1;
student /= 2;
student %= 2;

student++;
student--;

console.log(student);

/* Operator Prededence
   1. paranthesis
   2. exponents
   3. multiplication & division & module
   4. addition & substraction

   */

let result = 1 + 2 * 3 + 4 ** 2;
// 1+2*3+16

// 1+6+16

// 23

console.log(result);

let result1 = (12 % 5) + 8 / 2;

//12%5+4
//2+4
//6

console.log(result1);

let result2 = 6 / 2 ** (2 + 5);

//    6/2 ** (7)
//6/128
//0.0468

console.log(result2);
