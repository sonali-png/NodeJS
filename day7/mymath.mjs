const PI = 3.141;
const E = 2.718;

function add(a, b){
    return a + b;
}
function subtract(a, b){
    return a - b;
}
const multiply = (a, b) => a * b;
const divide = (a, b) => b !== 0 ? a / b: NaN;

//named export
export {PI, E, add, divide};

export default{
    constants: {PI, E},
    basic:{add, subtract},
    advanced: {multiply, divide},

    isEven: n => n % 2 == 0
    /* function isEven(n){
        return n % 2 == 0;
    } */
}