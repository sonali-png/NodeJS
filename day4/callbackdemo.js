//In js you can send function as parameter to other functions
function greet(callback) {
    console.log("Hello from function");
    callback();
}
function printName() {
    console.log("Hello sonali");
}
greet(printName);
greet(()=>console.log("Hello console"));
