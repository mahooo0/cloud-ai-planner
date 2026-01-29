import chalk from "chalk";
import { PlanStep } from "./planner.js";
import { ParsedPrompt } from "./parser.js";

export function formatPlan(parsed: ParsedPrompt, steps: PlanStep[]): string {
  const lines: string[] = [];

  lines.push(chalk.bold.cyan("═══════════════════════════════════════"));
  lines.push(chalk.bold.cyan("         ПЛАН ВЫПОЛНЕНИЯ ЗАДАЧИ       "));
  lines.push(chalk.bold.cyan("═══════════════════════════════════════"));
  lines.push("");

  if (parsed.systemContext) {
    lines.push(chalk.gray(`Контекст: ${parsed.systemContext.slice(0, 80)}...`));
    lines.push("");
  }

  if (parsed.scope) {
    lines.push(chalk.yellow(`Скоуп: ${parsed.scope.slice(0, 120)}`));
    lines.push("");
  }

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    lines.push(chalk.bold.green(`  ${i + 1}. ${step.phase}`));

    for (let j = 0; j < step.tasks.length; j++) {
      lines.push(chalk.white(`     ${i + 1}.${j + 1} ${step.tasks[j]}`));
    }
    lines.push("");
  }

  if (steps.length === 0) {
    lines.push(chalk.yellow("  Не удалось выделить шаги из промпта."));
    lines.push("");
  }

  lines.push(chalk.bold.cyan("═══════════════════════════════════════"));

  return lines.join("\n");
}
