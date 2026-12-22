// Baut index.html aus src/ui.html, src/style.css und src/engine.js zusammen und trägt die Web-App-Dateien ein.
// Aufruf: node build.js
const fs = require("fs");
const ui = fs.readFileSync("src/ui.html", "utf8");
const engine = fs.readFileSync("src/engine.js", "utf8");
const style = fs.readFileSync("src/style.css", "utf8");
let html = ui.replace("/*STYLE*/", () => style).replace("/*ENGINE*/", () => engine);
const kopf = `<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="theme-color" content="#0e0f13" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="apple-mobile-web-app-title" content="Promille">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
`;
const sw = `<script>
// Offline-Speicher nur auf echten Webadressen (GitHub Pages), nicht lokal als Datei
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
</script>
`;
html = html.replace("<title>", kopf + "<title>").replace("</body>", sw + "</body>");
fs.writeFileSync("index.html", html);
const version = "v" + require("crypto").createHash("sha1").update(html).digest("hex").slice(0, 10);
fs.writeFileSync("sw.js", fs.readFileSync("sw.js", "utf8").replace(/const VERSION = ".*";/, `const VERSION = "${version}";`));
console.log("index.html gebaut, Version " + version);
