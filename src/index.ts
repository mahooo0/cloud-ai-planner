#!/usr/bin/env node

import { Command } from "commander";
import fs from "node:fs";
import { parsePromptFile } from "./parser.js";
import { generatePlan } from "./planner.js";
import { formatPlan } from "./formatter.js";
import { watchDirectory } from "./watcher.js";

const program = new Command();

program
  .name("cloud-ai")
  .description("CLI tool for parsing SC+SAMP prompts and generating execution plans")
  .version("1.0.0");

program
  .command("plan <file>")
  .description("Parse a prompt file and output an execution plan")
  .action((file: string) => {
    if (!fs.existsSync(file)) {
      console.error(`File not found: ${file}`);
      process.exit(1);
    }
    const content = fs.readFileSync(file, "utf-8");
    const parsed = parsePromptFile(content);
    const steps = generatePlan(parsed);
    console.log(formatPlan(parsed, steps));
  });

program
  .command("watch <dir>")
  .description("Watch a directory for new/changed prompt files")
  .action((dir: string) => {
    if (!fs.existsSync(dir)) {
      console.error(`Directory not found: ${dir}`);
      process.exit(1);
    }
    watchDirectory(dir);
  });

program.parse();
