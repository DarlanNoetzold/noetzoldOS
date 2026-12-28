const { readFileSync, writeFileSync } = require("fs");
const { extname } = require("path");
const { parse } = require("ini");
const { walkFiles } = require("./lib/walkFiles");

const PUBLIC_DIR = "public";
const SHORTCUT_EXTENSION = ".url";

const getAllShortcuts = (rootPath) => {
  const shortcutData = {};

  walkFiles(rootPath, (fullPath, entry, directory) => {
    if (extname(entry).toLowerCase() !== SHORTCUT_EXTENSION) return;

    const dirName = directory.replace(PUBLIC_DIR, "").replace(/\\/g, "/");

    if (!shortcutData[dirName]) shortcutData[dirName] = {};

    const { InternetShortcut } =
      parse(readFileSync(fullPath).toString()) || {};

    if (InternetShortcut) shortcutData[dirName][entry] = InternetShortcut;
  });

  return shortcutData;
};

writeFileSync(
  "./public/.index/shortcutCache.json",
  JSON.stringify(getAllShortcuts(PUBLIC_DIR))
);
