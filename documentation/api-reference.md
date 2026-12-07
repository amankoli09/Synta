# API reference

Responses have `{success: true, data: ...}` or `{success: false, error: ...}`. The server listens on loopback.

| Method | Route | Purpose |
|---|---|---|
| GET | /api/health | Backend, database and key configuration status; model |
| GET | /api/dashboard | Persistent counts and recent documents |
| POST | /api/documentation/generate | Validate, generate, save and return documentation |
| GET | /api/documentation | List documents |
| GET, DELETE | /api/documentation/:id | Retrieve or delete a document |
| PUT | /api/documentation/:id/review | Save a document-specific manual review and notes |
| GET | /api/samples, /api/samples/:id | List or retrieve trusted samples |
| POST | /api/prompts/compare | Run and save three prompt responses |
| GET | /api/prompts/comparisons | List comparisons |
| PUT | /api/prompts/comparisons/:id | Save manual scores and notes |
| POST | /api/tests/run | Execute an allowlisted sample ID |
| GET | /api/tests/results | List test results |
| POST | /api/tests/verify | Update manual review status and notes |
| GET, PUT | /api/settings | Read or update non-secret defaults |

Generation accepts `projectName`, `sourceCode`, `language`, `purpose`, `audience`, and `format`. The API validates input and structured model output; no API key is returned.
