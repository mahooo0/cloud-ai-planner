import chokidar from "chokidar";
import fs from "node:fs";
import { parsePromptFile } from "./parser.js";
import { generatePlan } from "./planner.js";
import { formatPlan } from "./formatter.js";

export function watchDirectory(dir: string): void {
  console.log(`Watching directory: ${dir}`);

  const watcher = chokidar.watch(dir, {
    persistent: true,
    ignoreInitial: false,
    awaitWriteFinish: { stabilityThreshold: 300 },
  });

  watcher.on("add", (filePath) => processFile(filePath));
  watcher.on("change", (filePath) => processFile(filePath));

  watcher.on("error", (error) => {
    console.error(`Watcher error: ${error.message}`);
  });
}

function processFile(filePath: string): void {
  if (!filePath.endsWith(".txt") && !filePath.endsWith(".md")) return;

  console.log(`\nProcessing: ${filePath}`);
  const content = fs.readFileSync(filePath, "utf-8");
  const parsed = parsePromptFile(content);
  const steps = generatePlan(parsed);
  console.log(formatPlan(parsed, steps));
}
