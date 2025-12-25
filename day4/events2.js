const EventEmitter = require("events");
class MyEmitter extends EventEmitter {};
const myEmitter = new MyEmitter();
//Every event has listner /subscriers
//when an event occurs , the code in the subscribers /listners runs
myEmitter.on("greet", (name) => {
    console.log("Hello", name);
});
myEmitter.on("greet", () => {
    console.log("Someone was greeted");
});
console.log("Greeting someone");
myEmitter.emit("greet", "Arun");
myEmitter.once("specialOffer", () => {
    console.log("You got a special offer");
});
myEmitter.on("error", (err)=> {
    console.log("Qn error occured ", err);
});
myEmitter.emit("error", new Error("Something went wrong"));
myEmitter.emit("specialOffer");
console.log("Special Offer");
myEmitter.emit("specialOffer");
myEmitter.emit("specialOffer");