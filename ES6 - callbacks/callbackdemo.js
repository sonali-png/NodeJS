//IN JS you can send functions as parameters to other functions

function greet(callback){
    console.log("Hello from function");
    callback();
}

function printName(){
    console.log("Hello Arun");
}
greet(printName);

greet(() => console.log("HI there"));

