import path from "node:path";
import chalk from "chalk";

const log = console.log;

const __dirname = import.meta.dirname;
const __filename = import.meta.filename;

log(`directory name: ${chalk.blue(__dirname)}`);
log(`file name: ${chalk.red(__filename)}`);

// constructing file path
log(path.resolve( "fs", "index.js"));

// file name
log(path.basename("package.json"))

// ext name
log(path.extname("package.json"))

//dir name
log(path.dirname("package.json"))