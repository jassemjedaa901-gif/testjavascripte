function reverseString(str) {
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}

function factorial(n) {
  if (n < 0) return undefined;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function fibonacci(n) {
  const sequence = [];
  if (n <= 0) return sequence;
  if (n >= 1) sequence.push(0);
  if (n >= 2) sequence.push(1);
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

console.log(reverseString("hello"));
console.log(countCharacters("hello world"));
console.log(capitalizeWords("hello world from js"));
console.log(findMax([1, 5, 3, 9]));
console.log(findMin([1, 5, 3, 9]));
console.log(sumArray([1, 2, 3, 4]));
console.log(filterArray([1, 2, 3, 4, 5], x => x > 3));
console.log(factorial(5));
console.log(isPrime(7));
console.log(isPrime(8));
console.log(fibonacci(7));
