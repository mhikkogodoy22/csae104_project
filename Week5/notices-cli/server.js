const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3001;

const server = http.createServer((req, res) => {
  if (req.url === "/notices") {
    const data = fs.readFileSync(path.join(__dirname, "notices.json"), "utf8");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(data);
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from the notices server!");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
