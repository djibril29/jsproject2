function isPrime(number) {
  if (number <= 1) {
    return false;
  }

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}
const inputNumber = 7;
const outputIsPrime = isPrime(inputNumber);
console.log(outputIsPrime);
