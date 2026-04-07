function naturalSum(n) {
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i; // add each number to sum
  }

  return sum;
}

// Example usage
let result = naturalSum(5);
console.log(`The sum of numbers from 1 to 5 is ${result}`);