import EventEmitter from "node:events";

const studentEvents = new EventEmitter();

studentEvents.on("studentAdded", (student) => {
    console.log(`${student.name} added successfully!`);
});

studentEvents.on("studentDeleted", (student) => {
    console.log(`${student.name} deleted successfully!`);
});

export default studentEvents;