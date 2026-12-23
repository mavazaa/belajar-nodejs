const path = require("path");
const fs = require("fs");

const filePath = path.join(__dirname, "data", "users", "profile.json");

console.log(filePath);

const configPath = path.resolve("config", "app.json");

console.log(configPath);

const fullPath = "home/users/data/config.json";
// ? untuk melihat folder saja .dirname
console.log(path.dirname(fullPath));

// ? untuk melihat file saja .basename
console.log(path.basename(filePath));

console.log(path.extname(fullPath));
