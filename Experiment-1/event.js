const EventEmitter = require("events");
const emitter = new EventEmitter();
// Creating events
emitter.on("greet", (name) => {
    console.log(`Hello, ${name}!`);
});
emitter.on("exit", () => {
    console.log("Exit event triggered.");
});
console.log("Start");
setTimeout(() => {
    console.log("setTimeout");
}, 0);
setImmediate(() => {
    console.log("setImmediate");
});
process.nextTick(() => {
    console.log("process.nextTick");
});
emitter.emit("greet", "Student");
emitter.emit("exit");
console.log("End");