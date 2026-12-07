# Generation workflow

```mermaid
flowchart TD
 A[Submit code and preferences] --> B[Validate request]
 B --> C[Construct three structured prompts]
 C --> D[Request structured Gemini response]
 D --> E[Validate response schema]
 E --> F[Save SQLite record]
 F --> G[Write Markdown file]
 G --> H[Return result]
 H --> I[Refresh dashboard and history]
```

The server streams the current stage during generation and reports failures. Some network infrastructure may buffer progress. SQLite or Turso is the source of truth; local Markdown file creation is best effort and a saved document can still be exported if file creation fails.
