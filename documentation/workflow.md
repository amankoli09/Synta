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

The interface reports a single in-flight operation; it does not claim intermediate stages have finished. A failure is shown to the user. The database insert and file write are not an atomic transaction; a file-write failure can leave a saved record.
