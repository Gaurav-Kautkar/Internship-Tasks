let numbers = [10, 20, 30, 40, 50];

console.log("Original Array:");
console.log(numbers);

numbers.push(60);

console.log("After push:");
console.log(numbers);

numbers.pop();

console.log("After pop:");
console.log(numbers);

numbers.unshift(5);

console.log("After unshift:");
console.log(numbers);

numbers.shift();

console.log("After shift:");
console.log(numbers);

console.log("First element:", numbers[0]);

console.log("Array length:", numbers.length);