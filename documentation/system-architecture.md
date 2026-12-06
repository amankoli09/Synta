# System architecture

```mermaid
flowchart LR
 U[User] --> UI[React / Next.js UI]
 UI -->|REST on the same server| API[Next.js route handlers]
 API --> P[Three prompt templates]
 P --> G[Gemini API]
 API --> DB[(SQLite)]
 API --> F[Local Markdown output]
 API --> T[Allowlisted sample runners]
```

The browser renders Markdown without enabling raw HTML. Next.js route handlers validate inputs with Zod and use parameterized SQLite statements. Gemini credentials remain in the server environment. SQLite uses Node's built-in database API. The application binds its server to loopback for local use.
