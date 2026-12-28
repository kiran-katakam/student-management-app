import http from "node:http";
import fs from "node:fs";

const server = http.createServer((req, res) => {
  const url = req.url;

  switch (url) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(
        `
        <!doctype html>
        <html>
        <head>
            <title>Home</title>
        </head>
        <body>
            Welcome to Node.js
        </body>
        </html>
        `,
      );
      break;

    case "/students":
      const data = fs.readFileSync("./http/data.json", "utf-8");
      const json = JSON.parse(data);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(json.students));
      break;

    default:
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end(
        `
        <!doctype html>
        <html>
        <head>
            <title>404</title>
        </head>
        <body>
            Page Not Found
        </body>
        </html>
        `
      );
      break;
  }
});

server.listen(8000);
