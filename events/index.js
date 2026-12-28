import events from "node:events";

const emitter = new events.EventEmitter();

emitter.on("StudentJoined", (name) => {
  console.log(`${name} joined the class`);
});

emitter.emit("StudentJoined", "Kiran");

emitter.once("AssignmentSubmitted", (name) => {
  console.log(`${name} submitted the assignment`);
});

emitter.emit("StudentJoined", "Dev")

emitter.emit("AssignmentSubmitted", "Kiran")
emitter.emit("AssignmentSubmitted", "Dev")