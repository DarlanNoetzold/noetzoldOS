const { readFileSync, writeFileSync } = require("fs");
const { minify } = require("terser");
const { extname } = require("path");
const { walkFiles } = require("./lib/walkFiles");

const OUT_PATH = "out";

const JS_MINIFIER_CONFIG = {
  compress: true,
  ecma: 2021,
  mangle: true,
  output: {
    comments: false,
  },
  sourceMap: false,
};

const minifyJsFile = async (fullPath) => {
  const js = readFileSync(fullPath);
  const { code: minifiedJs, error } = await minify(
    js.toString(),
    JS_MINIFIER_CONFIG
  );

  if (!error && minifiedJs?.length > 0) {
    writeFileSync(fullPath, minifiedJs);
  }
};

const minifyJsFiles = (path) => {
  const tasks = [];

  walkFiles(path, (fullPath, entry) => {
    if (extname(entry).toLowerCase() === ".js") tasks.push(minifyJsFile(fullPath));
  });

  return Promise.all(tasks);
};

minifyJsFiles(OUT_PATH);
