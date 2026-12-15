const temp = -100;

if (temp > 0) {
  consol.log("The weather is GOOD");
} else if (temp <= 30) {
  console.log("The weather is GOOD");
} else {
  console.log("The weather is BAD");
}

const temp1 = 100;
if (temp1 > 0 && temp1 <= 30) {
  console.log("The weather is GOOD");
} else {
  console.log("The weather is BAD");
}

const temp2 = -250;
if (temp2 < 0 && temp1 > 30) {
  console.log("The weather is BAD");
} else {
  console.log("The weather is GOOD");
}

let isSunny = true;

if (isSunny) {
  console.log("Is is SUNNY");
} else {
  console.log("It is not SUNNY");
}

isSunny = false;
if (!isSunny) {
  console.log("It is CLOUDY");
} else {
  console.log("It is SUNNY");
}
