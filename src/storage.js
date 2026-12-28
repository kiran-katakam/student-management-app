import fs from "node:fs";
import path from "node:path";

const __dirname = import.meta.dirname;

const filePath = path.join(__dirname, "students.json");

export function loadStudents() {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

export function saveStudents(students) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(students, null, 2)
    );
}