const { readdirSync, statSync } = require("fs");
const { join } = require("path");

const walkFiles = (directory, onFile) => {
  readdirSync(directory).forEach((entry) => {
    const fullPath = join(directory, entry);

    if (statSync(fullPath).isDirectory()) walkFiles(fullPath, onFile);
    else onFile(fullPath, entry, directory);
  });
};

module.exports = { walkFiles };
