/**
 * This file includes basic formula functions for adding, subtracting, multiplying, and dividing numbers.
 */

const add = (...args) => args.reduce((acc, val) => acc + val, 0);
const subtract = (...args) => args.reduce((acc, val) => acc - val);
const multiply = (...args) => args.reduce((acc, val) => acc * val, 1);
const divide = (...args) => args.reduce((acc, val) => (val !== 0 ? acc / val : null));

module.exports = { add, subtract, multiply, divide };
