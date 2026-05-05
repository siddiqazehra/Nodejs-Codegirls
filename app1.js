const { calc } = require('./app.js');
const run = function() {
    console.log(calc(5, 3));
}
run(); 

import { calc } from './app.js';
const run = function() {
    console.log(calc(5, 3));
}
export function calc(x, y) {
    return x * y;
}
console.log(calc(5, 3));
