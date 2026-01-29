# cloud-ai-planner

CLI-приложение, которое парсит структурированные промпты в формате SC+SAMP и выводит план выполнения задачи.

## Установка

```bash
npm install
```

## Использование

### Разовый запуск

```bash
npx tsx src/index.ts plan ./prompts/test-prompt.txt
```

### Автоматический watcher

```bash
npx tsx src/index.ts watch ./prompts/
```

## Формат промпта (SC+SAMP)

```
[SYSTEM CONTEXT]
Контекст системы...

[SCOPE]
Область задачи...

[ASSUMPTIONS]
Допущения...

[METADATA]
Метаданные...

[PROMPT]
Текст задачи...
```
