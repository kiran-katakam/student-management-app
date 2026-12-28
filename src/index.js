import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import {
    addStudent,
    viewStudents,
    searchStudent,
    updateStudent,
    deleteStudent
} from "./students.js";

import { displaySystemInfo } from "./system.js";

const rl = readline.createInterface({ input, output });
const log = console.log;

async function getStudentInfo() {
    const name = (await rl.question("Enter name: ")).trim();
    const age = Number(await rl.question("Enter age: "));
    const course = (await rl.question("Enter course: ")).trim();

    if (!name || !course || !Number.isInteger(age) || age <= 0) {
        throw new Error("Invalid student information!");
    }

    return { name, age, course };
}

async function getStudentId() {
    const id = (await rl.question("Enter student ID: ")).trim();

    if (!id) {
        throw new Error("Student ID cannot be empty!");
    }

    return id;
}

let running = true;

while (running) {
    log(`
===== Student Management System =====

1. Add Student
2. View All Students
3. Search Student
4. Update Student
5. Delete Student
6. System Information
7. Exit
    `);

    const choice = (await rl.question("Enter your choice: ")).trim();

    try {
        switch (choice) {
            case "1": {
                const id = await getStudentId();
                const information = await getStudentInfo();

                addStudent({ id, ...information });
                break;
            }

            case "2": {
                console.table(viewStudents());
                break;
            }

            case "3": {
                const id = await getStudentId();
                const student = searchStudent(id);

                if (!student) {
                    throw new Error("Student not found!");
                }

                console.table([student]);
                break;
            }

            case "4": {
                const id = await getStudentId();

                if (!searchStudent(id)) {
                    throw new Error("Student not found!");
                }

                const information = await getStudentInfo();

                updateStudent(id, information);
                log("Student updated successfully!");
                break;
            }

            case "5": {
                const id = await getStudentId();

                deleteStudent(id);
                break;
            }

            case "6": {
                displaySystemInfo();
                break;
            }

            case "7": {
                running = false;
                log("Exiting application...");
                break;
            }

            default:
                log("Invalid choice! Please try again.");
        }
    } catch (error) {
        log(`Error: ${error.message}`);
    }
}

rl.close();