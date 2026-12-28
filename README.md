
# An overview on Node.js

### What is Node.js, and why was it introduced?
- Node.js is a JavScript runtime environment
- Normally JavaScript will run only on browser
- Node.js provides a runtime environment for JS to run outside the browse
- It is introduced so that we can build backend systems using the same language that is used in frontend

### How is Node.js different from JavaScript?
- Node.js is the runtime environment
- It provides all the key modules and environment to run JavaScript
- Where as JavaScript is a scripting language which is introduced to manipulate DOM and perform other operations in the frontend

### What is the V8 JavaScript engine?
- V8 engine is what executes the JavaScript (browser/Nodejs)
- It is built by google
- It is written in C++ and mainly focuses upon fast JavaScript execution
- It is the default engine in the chromium based browsers

### What is the difference between browser JavaScript and Node.js?
- The main difference would be the purpose
- Browser JS is for the frontend, where as NodeJS is for the server side
- Also the the libraries provided are different too
- You don't want document details in Node and fs in the browser

### What is npm, and why do we use it?
- npm stands for Node Package Manager
- As the name suggests it helps us to manage the packages for node
- we can install/remove/update packages, setup custom scripts, instructions for the node to follow

### What is the difference between package.json and package-lock.json?

| Feature | package.json | package-lock.json |
| --- | --- | --- |
| Purpose | It's main purpose is to store the meta data about the project (dependencies and all) | It's purpose is to guarantee identical dependency tree across all environments |
| Version | The version numbers can be flexible | Pinpoints to exact version number |
| Usage | Used in day to day development | It is mainly used to replicate the exact dependency and eliminates dependency resolving overhead |
| Command | `npm install` | `npm ci` |

### What is node_modules?
- node_modules is a directory which contains all the installed packages of a project
- It also contains the dependencies required by those packages
- It is automatically generated when we run npm install
- We generally don't push node_modules to git as it can be regenerated using package.json and package-lock.json

### What is the difference between dependencies and devDependencies?
- Dependencies are the packages required for the application to run
- Where as devDependencies are the packages required during the development, testing or building of the application
- For example, express would be a dependency and typescript or eslint would be a devDependency
- We can install dependencies using `npm install <package>`
- We can install devDependencies using `npm install -D <package>`

### What is the difference between synchronous and asynchronous file operations?
- Synchronous file operations block the execution of the remaining code until the file operation is completed
- Asynchronous file operations allow the remaining code to execute while the file operation is being performed
- Once the asynchronous operation is completed, we can handle the result using callbacks or promises
- For example, `fs.readFileSync()` is synchronous and `fs.readFile()` is asynchronous
- Asynchronous operations are generally preferred in servers as they don't block the main thread while waiting for file operations

### What is EventEmitter, and how does it work?
- EventEmitter is a class provided by the events module in Node.js
- It allows us to create custom events and perform operations whenever those events are triggered
- We can register an event listener using the `on()` method
- We can trigger an event using the `emit()` method and also pass data along with it
- The registered listeners are executed synchronously when the event is emitted
- The `on()` method listens every time the event is emitted, where as `once()` listens only for the first occurrence

### What is the purpose of the Path and OS modules?
- The path module is used to work with file and directory paths
- It helps us to construct and manipulate paths without worrying about the differences between operating systems
- Some of the methods provided are `path.join()`, `path.basename()`, `path.dirname()` and `path.extname()`
- Where as the os module is used to retrieve information about the operating system on which Node.js is running
- We can retrieve information such as the platform, architecture, hostname, available memory and CPU cores

### How does an HTTP server work in Node.js?
- Node.js provides a built-in http module which allows us to create an HTTP server
- We can create a server using the `http.createServer()` method
- The server listens on a specific port using the `listen()` method
- Whenever a client sends a request, the server executes the registered request handler
- The request object contains information about the incoming request such as the URL, method and headers
- The response object is used to send the status code, headers and response data back to the client
- We use `res.end()` to complete the response

### What is the difference between npm install and npm ci?

| Feature | npm install | npm ci |
| --- | --- | --- |
| Purpose | Used to install and manage packages | Used to perform a clean and consistent installation |
| Lock file | Can create or update package-lock.json | Requires an existing package-lock.json |
| Versions | Can resolve versions based on package.json | Installs the exact dependency tree from package-lock.json |
| node_modules | Can reuse the existing node_modules | Removes the existing node_modules before installation |
| Usage | Mainly used during development | Mainly used in CI/CD pipelines and deployments |
| Mismatch | Can update the lock file | Throws an error if package.json and package-lock.json are inconsistent |

### Explain the Node.js architecture. How do V8, libuv and the event loop work together?
- Node.js mainly uses the V8 engine and libuv to execute JavaScript and handle asynchronous operations
- V8 is responsible for compiling and executing JavaScript code
- libuv is a C library which provides the event loop, asynchronous I/O and a thread pool
- The main JavaScript code is executed on a single thread
- Whenever an asynchronous operation is encountered, Node.js can delegate it to the operating system or the libuv thread pool depending upon the type of operation
- Meanwhile the main thread can continue executing the remaining JavaScript code
- Once the asynchronous operation is completed, its callback becomes ready for execution
- The event loop coordinates when these callbacks can be executed on the main JavaScript thread
- This architecture allows Node.js to handle multiple operations concurrently without blocking the main thread

### What is the difference between blocking and non-blocking code? Why can Node.js handle many requests even though it is single-threaded?
- Blocking code prevents the execution of other JavaScript code until the current operation is completed
- Non-blocking code allows the remaining code to execute without waiting for the operation to complete
- Node.js executes JavaScript on a single main thread by default, but it also makes use of the operating system and the libuv thread pool for asynchronous operations
- When a request involves an asynchronous operation such as reading a file or querying a database, Node.js can handle other requests while waiting for the result
- Once the operation is completed, the event loop allows the corresponding callback to be executed
- This is why Node.js can handle a large number of concurrent I/O operations without creating a separate thread for every request
- However, CPU intensive operations can still block the main thread and affect the performance of the application
- We can make use of worker threads for such CPU intensive operations

### What is the difference between chmod, chown and chgrp? What do permissions like 644 and 755 mean?
- These are commands used to manage file permissions and ownership in Unix based operating systems
- `chmod` is used to change the permissions of a file or directory
- `chown` is used to change the owner of a file or directory
- `chgrp` is used to change the group associated with a file or directory
- File permissions are divided into three categories: owner, group and others
- Each category can have read, write and execute permissions

| Permission | Symbol | Numeric value |
| --- | --- | --- |
| Read | r | 4 |
| Write | w | 2 |
| Execute | x | 1 |
| No permission | - | 0 |

- The numeric permissions are calculated by adding the values of the required permissions
- The first digit represents the owner, the second represents the group and the third represents others

| Permission | Owner | Group | Others |
| --- | --- | --- | --- |
| 644 | Read + Write | Read | Read |
| 755 | Read + Write + Execute | Read + Execute | Read + Execute |
| 777 | Read + Write + Execute | Read + Write + Execute | Read + Write + Execute |

Examples:

- `chmod 644 file.txt` - Changes the permissions of the file to 644
- `chmod 755 script.sh` - Changes the permissions of the script to 755
- `chown kiran file.txt` - Changes the owner of the file to kiran
- `chgrp developers file.txt` - Changes the group of the file to developers
