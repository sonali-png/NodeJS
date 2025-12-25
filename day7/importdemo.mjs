import {name, age, greet} from './user.mjs';

console.log(name);
console.log(age);
console.log(greet());

import User from './user.mjs';

const userArun = new User("Arun", 25);

console.log(`Name: ${userArun.name} and Age: ${userArun.age}`);