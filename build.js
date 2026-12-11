// Baut index.html aus src/ui.html und src/engine.js zusammen.
// Aufruf: node build.js
const fs = require("fs");
const ui = fs.readFileSync("src/ui.html", "utf8");
const engine = fs.readFileSync("src/engine.js", "utf8");
fs.writeFileSync("index.html", ui.replace("/*ENGINE*/", engine));
console.log("index.html gebaut");
