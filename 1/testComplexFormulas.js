const { areaOfCircle, areaOfRectangle, factorial } = require('./complexFormula');

console.log('Testing areaOfCircle:');
console.log('Area of circle with radius 5:', areaOfCircle(5)); // Expected: 78.53981633974483

console.log('Testing areaOfRectangle:');
console.log('Area of rectangle with length 4 and width 6:', areaOfRectangle(4, 6)); // Expected: 24

console.log('Testing factorial:');
console.log('Factorial of 5:', factorial(5)); // Expected: 120
console.log('Factorial of 0:', factorial(0)); // Expected: 1