import fs from "node:fs";
import chalk from "chalk";

const oldFileName = "./fs/data/student.txt"
const newFileName = "./fs/data/kiran.txt"
// Initialization
fs.writeFileSync(
  oldFileName,
  `Kiran
SDE Intern
I Love building things`,
);

// File to delete
fs.writeFileSync("./fs/data/temp", "lol")

const log = console.log;

let data = fs.readFileSync(oldFileName, "utf-8");

// Before Appending
log(chalk.red(data));

fs.appendFileSync(oldFileName, "\nBye");

data = fs.readFileSync(oldFileName, "utf-8");

//After Appending
log(chalk.blue(data));

// Renaming File
fs.renameSync(oldFileName, newFileName)

data = fs.readFileSync("./fs/data/kiran.json")

// Delete a files
fs.rmSync("./fs/data/temp")

const json = JSON.parse(data)

log(`Type: ${typeof json}`)
log(json.name)