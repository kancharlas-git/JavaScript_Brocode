try {
  const dividend = window.prompt("Enter a dividend");
  const divisor = window.prompt("Enter a divisor");
  const result = dividend / divisor;

  if (divisor == 0) {
    throw new Error("You cant divide by zero");
  }

  if (isNaN(dividend) || isNaN(divisor)) {
    throw new Error("Values must be a number");
  }

  console.log(result);
} catch (error) {
  console.error(error);
}
