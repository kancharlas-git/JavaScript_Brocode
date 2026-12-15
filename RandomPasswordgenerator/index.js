function passwordGenerator(
  length,
  includeLowerCase,
  includeUpperCase,
  includeSymbols,
) {
  const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const symbols = "~!@#$%^&*()_+=-";

  let allowedChars = "";
  let password = "";

  allowedChars += includeLowerCase ? lowerCaseChars : "";
  allowedChars += includeUpperCase ? upperCaseChars : "";
  allowedChars += includeSymbols ? symbols : "";

  if (length <= 0) {
    return `(password length must be atlreast 1)`;
  }
  if (allowedChars.length === 0) {
    return `(At least one set of chars should be selected)`;
  }

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * (allowedChars.length - 1)) + 1;
    password = password + allowedChars[randomIndex];
  }

  return password;
}

let length = 12;
let includeLowerCase = true;
let includeUpperCase = true;
let includeSymbols = true;

console.log(
  passwordGenerator(length, includeLowerCase, includeUpperCase, includeSymbols),
);
