import { ParsedPrompt } from "./parser.js";

export interface PlanStep {
  phase: string;
  tasks: string[];
}

const PHASE_KEYWORDS: Record<string, string[]> = {
  "Анализ": ["анализ", "исследовать", "изучить", "определить", "выявить", "analyze", "research", "investigate", "define"],
  "Архитектура": ["архитектур", "спроектировать", "дизайн", "структур", "схем", "architect", "design", "structure", "schema"],
  "Реализация": ["реализовать", "создать", "написать", "разработать", "implement", "create", "build", "develop", "code", "write"],
  "Тестирование": ["тест", "проверить", "валидац", "верифик", "test", "verify", "validate", "check", "qa"],
  "Деплой": ["деплой", "развернуть", "deploy", "release", "publish", "ship", "ci/cd", "pipeline"],
};

export function generatePlan(parsed: ParsedPrompt): PlanStep[] {
  const text = `${parsed.prompt} ${parsed.scope}`.toLowerCase();
  const sentences = text
    .split(/[.!?\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);

  const steps: PlanStep[] = [];

  for (const [phase, keywords] of Object.entries(PHASE_KEYWORDS)) {
    const matched = sentences.filter((s) =>
      keywords.some((kw) => s.includes(kw))
    );

    if (matched.length > 0) {
      steps.push({
        phase,
        tasks: matched.map((s) => capitalize(s)),
      });
    }
  }

  // If no phases matched, create a generic plan from all sentences
  if (steps.length === 0 && sentences.length > 0) {
    steps.push({
      phase: "Реализация",
      tasks: sentences.slice(0, 10).map((s) => capitalize(s)),
    });
  }

  return steps;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
