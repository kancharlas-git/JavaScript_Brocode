const date = new Date();
console.log(date);

const date1 = new Date(2024, 11, 31, 12, 0, 0, 0);
console.log(date1);

console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDate());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());
console.log(date.getDay());

console.log(date.setFullYear(2000));
console.log(date.setMonth(2));
console.log(date.setDate(2));
console.log(date.setHours(2));
console.log(date.setMinutes(2));
console.log(date.setSeconds(2));
console.log(date.setMilliseconds(2));

console.log(date);

const date3 = new Date("2023-12-31");
const date4 = new Date("2024-01-30");

if (date4 > date3) {
  console.log("HAPPY NEW YEAR");
}
