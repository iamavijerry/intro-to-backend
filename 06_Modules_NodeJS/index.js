// const math = require('./math.js');

// console.log(math.summ(5, 9));
// console.log(math.subb(5, 4));

import sum, {subtract, multiply, divide, name} from './moduleexports.js'

console.log(sum(5,9))
console.log(subtract(10, 8), multiply(9,7), divide(58,2), name)

