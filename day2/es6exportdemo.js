import {add, subtract} from './export2.mjs';
import multiply from './defaultExport.js';
//no need to use curly braces when importing default export
console.log(multiply(2, 5));
console.log(add(2,3));
console.log(subtract(10, 5));
//using ES6 method