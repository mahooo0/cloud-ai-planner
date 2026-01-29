export interface ParsedPrompt {
  systemContext: string;
  scope: string;
  assumptions: string;
  metadata: string;
  prompt: string;
}

const SECTION_HEADERS = [
  "SYSTEM CONTEXT",
  "SCOPE",
  "ASSUMPTIONS",
  "METADATA",
  "PROMPT",
] as const;

export function parsePromptFile(content: string): ParsedPrompt {
  const result: ParsedPrompt = {
    systemContext: "",
    scope: "",
    assumptions: "",
    metadata: "",
    prompt: "",
  };

  const lines = content.split("\n");
  let currentSection: string | null = null;
  const sectionContent: Record<string, string[]> = {};

  for (const line of lines) {
    const trimmed = line.trim();
    const header = SECTION_HEADERS.find(
      (h) => trimmed.toUpperCase() === h || trimmed.toUpperCase() === `[${h}]` || trimmed.toUpperCase() === `# ${h}`
    );

    if (header) {
      currentSection = header;
      sectionContent[header] = [];
      continue;
    }

    if (currentSection) {
      sectionContent[currentSection].push(line);
    }
  }

  const join = (key: string) => (sectionContent[key] || []).join("\n").trim();

  result.systemContext = join("SYSTEM CONTEXT");
  result.scope = join("SCOPE");
  result.assumptions = join("ASSUMPTIONS");
  result.metadata = join("METADATA");
  result.prompt = join("PROMPT");

  return result;
}
