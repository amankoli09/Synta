<div align="center">
  <img src="frontend/public/synta-logo.png" alt="Synta logo" width="96" />

  # Synta

  **AI-powered code documentation and technical explanations.**

  Turn source code into structured documentation, explore prompt strategies, and review real sample executions — in one local workspace.
</div>

---

## About

Synta is a local academic prototype for **Case Study 44: AI-Based Code Documentation & Technical Explanation Generator**. It uses Google Gemini to explain source code and generate documentation for different audiences. A single Next.js server provides both the interface and API, with SQLite for persistent local storage.

## Features

- **Documentation generator:** Paste or upload source code, select a language, audience and format, and generate structured documentation with Gemini.
- **Multiple views:** Explore the overview, code explanation, function documentation, commented code, user guide and limitations.
- **Exports:** Copy or download generated documentation as Markdown, text or PDF; download commented code separately.
- **Prompt comparison:** Run three prompt templates against your own code or a built-in sample and manually evaluate their outputs.
- **Testing and validation:** Run five bundled, trusted examples and record manual documentation reviews. Uploaded code is never executed.
- **History and settings:** Search previous documents, reopen source code, regenerate or delete records, and save local preferences.
- **Document reviews:** Mark individual documents as reviewed or needing corrections and save review notes.
- **Shared usage limit:** Gemini attempts are capped per UTC day across the app; settings show the current count.
- **Persistent storage:** Successful generations are saved to local SQLite or to Turso on Vercel. Local runs also create Markdown files on disk; hosted users can download them from the app.

## Tech stack

| Area | Technology |
| --- | --- |
| Application and API | Next.js, React, TypeScript, Node.js |
| AI | Google Gemini, Google Gen AI SDK |
| Data | SQLite via Node.js built-in SQLite API |
| Editor and interface | Monaco Editor, Lucide React, CSS |
| Validation and exports | Zod, React Markdown, jsPDF |

## Getting started

### Prerequisites

- **Node.js 22.18 or later** and npm.
- A Gemini API key and access to the configured model.
- Internet access for Gemini and the default Monaco Editor loader.
- Optional for sample execution: Python 3, a C++ compiler, and a Java JDK. If a required runtime is missing, Synta records the sample as **Not Executed**.

### 1. Install dependencies

From the project directory:

```bash
npm run install:all
```

### 2. Configure Gemini

Create your local environment file:

```bash
cp backend/.env.example backend/.env
```

Open `backend/.env` and set the following values:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Use a model available to your Gemini account. The environment file is ignored by Git and the key is read only by the server. Restart the app after changing it. Do not commit or share your actual API key.

### 3. Start Synta

```bash
npm run dev
```

Open **[http://localhost:5001](http://localhost:5001)**, then select **Go to dashboard**. Both the app and its API run on the same local server. No separate Express server is required.

## Using Synta

1. Open **Generate** and paste code, upload a file, or load a sample.
2. Enter a project name and choose the language, intended audience and documentation format.
3. Select **Generate documentation**, then review the generated sections and export what you need.
4. Use **History** to find saved work, **Compare** to evaluate prompts on your own code or a sample, and **Testing** to run the trusted examples and record a review. Select **Other** in the language selector to enter a language or technology that is not listed.

AI-generated explanations can be incorrect or incomplete. Review the output and commented code against the original source before relying on them.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run install:all` | Install Next.js application dependencies |
| `npm run dev` | Start the local development server on port 5001 |
| `npm run build` | Create a production build |
| `npm start` | Start the production build on port 5001 |
| `npm test` | Run API and trusted-sample integration tests against the running server |

`SYNTA_DAILY_AI_LIMIT` is an optional server environment variable (default: `60`). It caps the total number of Gemini API attempts per UTC day across all visitors. Each comparison prompt and each retry counts separately; unsuccessful attempts may also count. It is a request limit, not a guaranteed monetary or token spending cap. Set a quota with your Gemini provider as well. The limit is shared and does not prevent a visitor from consuming it.

For testing, keep the application running in one terminal and run `npm test` in another. The integration test creates test-result records in the local database. Sample execution uses fixed, allowlisted programs with timeouts; it does not run arbitrary uploaded code.

## Project structure

```text
DocuCode-AI/
├── frontend/
│   ├── public/                 # Synta logo and static assets
│   ├── src/app/                # Landing page, dashboard and API route
│   ├── src/server/             # Server logic and prompt templates
│   └── src/main.tsx            # Interactive workspace
├── backend/
│   ├── .env.example            # Environment template (no secrets)
│   └── database/               # Local SQLite data (ignored by Git)
├── samples/                    # Five trusted sample programs
├── tests/                      # Integration tests
├── outputs/                    # Generated local Markdown (ignored by Git)
├── documentation/              # Architecture, API and testing notes
├── reports/                    # Academic report and demo templates
└── package.json                # Project scripts
```

The `backend/` folder also retains the earlier Express implementation for reference; the current app uses Next.js route handlers instead.

## Local data and privacy

SQLite data is stored at `backend/database/docucode.sqlite`, and generated Markdown is stored in `outputs/`. These locations and `.env` files are ignored by Git. Deleting a documentation record in the app does not remove its generated Markdown file. Source code, outputs, and test records are stored locally in plaintext. Source code submitted for generation is sent to the configured Gemini API.

## Deploying to Vercel

1. Import this repository as a **single Next.js project**, selecting `frontend` as the root directory and Node.js 22.x as the runtime.
2. Create a Turso database and add `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` to the Vercel project's environment variables.
3. Add `GEMINI_API_KEY` and `GEMINI_MODEL` to the same Vercel environment. Keep tokens private and never commit them.
4. Deploy or redeploy the project. Database tables are created automatically on the first request. The Turso database starts empty; local SQLite records are not automatically copied.

On Vercel, documentation and history are persisted in Turso; Markdown can be downloaded from the interface instead of being saved to the server filesystem. The bundled sample library is available, but only the SQL sample is automatically executed in the hosted environment. Other samples report **Not Executed** and can be run locally. No authentication is currently implemented: anyone who can access the deployed app can access its shared data and use its configured API key. Restrict access before storing private information or sharing a deployment broadly.

## Limitations

- This is a local, single-user academic prototype; it does not provide authentication or multi-user access.
- Gemini responses and AI-generated comments require human review. Prompt instructions are not a guarantee against all prompt injection.
- Streaming progress reports the current server stage; network buffering can delay its display.
- PDF exports use built-in PDF fonts, so some non-Latin characters may not render correctly. Monaco normally loads from its default CDN.
- Document review is manual and does not prove the AI output is correct.
- Availability and quotas depend on the configured Gemini model and account.

## Documentation

- [System architecture](documentation/system-architecture.md)
- [Automation workflow](documentation/workflow.md)
- [API reference](documentation/api-reference.md)
- [Prompt engineering](documentation/prompt-engineering.md)
- [Testing methodology](documentation/testing-methodology.md)
- [Academic report template](reports/final-report-template.md)

## Publishing to GitHub

Before pushing, review your changes and confirm that local secrets, database files, and generated outputs are not staged. The included `.gitignore` excludes them. Create a repository on GitHub, then follow GitHub's instructions to add it as a remote and push your local branch. Never include your real `.env` file or Gemini API key in a commit.
