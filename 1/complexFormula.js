/**
 * This module provides complex mathematical formulas.
 * @module formulas/complexFormula
 * @description This module includes functions for calculating the area of a circle, the area of a rectangle, and the factorial of a number.
 * @example
 * const { areaOfCircle, areaOfRectangle, factorial } = require('./complexFormula');
 */
const { add, subtract, multiply, divide } = require('./basicFormula');

const areaOfCircle = (radius) => multiply(Math.PI, radius, radius);
const areaOfRectangle = (length, width) => multiply(length, width);
const factorial = (n) => (n === 0 ? 1 : multiply(n, factorial(subtract(n, 1))));

module.exports = { areaOfCircle, areaOfRectangle, factorial };
