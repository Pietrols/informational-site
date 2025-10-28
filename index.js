const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8080;

const server = http.createServer((req, res) => {
  // Get the requested URL path
  let filePath = "";

  // Route handling
  if (req.url === "/" || req.url === "/index") {
    filePath = path.join(__dirname, "project", "index.html");
  } else if (req.url === "/about") {
    filePath = path.join(__dirname, "project", "about.html");
  } else if (req.url === "/contact-me") {
    filePath = path.join(__dirname, "project", "contact-me.html");
  } else {
    // Any other route leads to 404
    filePath = path.join(__dirname, "project", "404.html");
    res.writeHead(404, { "Content-Type": "text/html" });
  }

  // Read and serve the file
  fs.readFile(filePath, (err, content) => {
    if (err) {
      // If file reading fails
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Server Error");
    } else {
      // Successfully read file - set status 200 if not already set
      if (!res.headersSent) {
        res.writeHead(200, { "Content-Type": "text/html" });
      }
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
