import { cpSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const outDir = resolve("dist/public");
const index = resolve(outDir, "index.html");

mkdirSync(resolve(outDir, "playground"), { recursive: true });
cpSync(index, resolve(outDir, "playground/index.html"));
cpSync(index, resolve(outDir, "404.html"));
