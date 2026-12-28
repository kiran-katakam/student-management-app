import { loadStudents, saveStudents } from "./storage.js";
import studentEvents from "./events.js";

export function addStudent(student) {
    const students = loadStudents();

    if (students.some(s => s.id === student.id)) {
        throw new Error("Student ID already exists!");
    }

    students.push(student);
    saveStudents(students);

    studentEvents.emit("studentAdded", student);
}

export function viewStudents() {
    return loadStudents();
}

export function searchStudent(id) {
    const students = loadStudents();

    return students.find(student => student.id === id);
}

export function updateStudent(id, information) {
    const students = loadStudents();

    const student = students.find(s => s.id === id);

    if (!student) {
        throw new Error("Student not found!");
    }

    Object.assign(student, information);

    saveStudents(students);
}

export function deleteStudent(id) {
    const students = loadStudents();

    const student = students.find(s => s.id === id);

    if (!student) {
        throw new Error("Student not found!");
    }

    const updatedStudents = students.filter(
        s => s.id !== id
    );

    saveStudents(updatedStudents);

    studentEvents.emit("studentDeleted", student);
}