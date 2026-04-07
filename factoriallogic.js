function factorial(n) {
  try {
    if (n < 0) throw "Number must be positive";
    if (isNaN(n)) throw "Invalid input";

    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    return result;
  } catch (error) {
    console.log("Error:", error);
  }
}

console.log(factorial(5)); 
console.log(factorial(-2)); 