console.log ("Hello from the arrays labs!")

// Exercise 1: Define an empty array
const foods = []
console.log('Exercise 1 result:', foods);

// Exercise 2: Add strings to the array
foods.push("pizza", "cheeseburger")
console.log('Exercise 2 result:', foods);

// Exercise 3: Insert at the beginning
foods.unshift ("taco")
console.log('Exercise 3 result:', foods);

// Exercise 4: Access an array element
const favFood = foods[1]
console.log('Exercise 4 result:', favFood);

// Exercise 5: Insert an element between two others
const newFoodItem = foods.splice(2, 0, "tofu");
console.log('Exercise 5 result:', foods);


// Exercise 6: Replace elements
const newFoodAdditions = foods.splice(1, 1, "sushi", "cupcake");
console.log('Exercise 5 result:', foods);

// Exercise 7: Using the slice() method
const yummy = foods.slice (1,3)
console.log('Exercise 7 result:', yummy);

// Exercise 8: Finding an index
const soyIdx = foods.indexOf("tofu");
console.log('Exercise 8 result:', soyIdx);

// Exercise 9: Joining elements
const allFoods = foods.join();
console.log('Exercise 9 result:', allFoods);

// Exercise 10: Check for an element
const hasSoup = foods.includes("soup");
console.log('Exercise 10 result:', hasSoup);

// Exercise 11: Odd numbers from an array

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
console.log (nums);
const odds = [];
for (const number of nums) {
  if (number % 2 === 1) {
  console.log(number + " is odd");
  
    // number.push = odds;
    // odds.push = [numbers];
} else {
    console.log(number + " is even");
}
};
console.log('Exercise 11 result:', odds);

// Exercise 12: FizzBuzz with arrays

const fizz = [];
const buzz = [];
const fizzbuzz = [];

for (const number of nums) {
  if (number % 3 === 0) {
  console.log(number + " is fizz");
  
  fizz.push(number);
} else if  (number % 5 === 0){
    console.log(number + " is buzz");
    buzz.push(number);
}
else (number % 5 ===0 && number % 3 ===0)
    console.log(number + " is fizzbuzz");
    fizzbuzz.push(number);
};
console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);

// Exercise 13: Retrieve the last array
const numArrays = [
	[100, 5, 23],
	[15, 21, 72, 9],
	[45, 66],
	[7, 81, 90]
];
console.dir(numArrays);
const numList = numArrays[3];

console.log('Exercise 13 result:', numList);

// Exercise 14: Accessing within nested arrays

const num = [];
num.push(numArrays[2][1]);

console.log('Exercise 14 result:', num);

// Exercise 15: Nested array sum
// Use nested loops or `forEach()` methods to sum up all numbers within 
//    `numArrays` nested arrays.
   
// 2) Assign the sum to a variable called `total`.


// Complete Exercise 15 in the space below:

let total = 0;
numArrays.forEach((num) => {  
  total = total + num;
  console.log(total)
});
console.log('Exercise 15 result:\n', total);
// I am not sure why this is giving me a wonky ist of all the arrays in the array values
// and not the sums; from the examples in the lectures this sould work, but I can't put my finger on the issue.
