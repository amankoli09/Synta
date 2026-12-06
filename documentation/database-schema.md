# Database schema

SQLite is initialized automatically in `backend/database/docucode.sqlite` with WAL enabled. `documentation` stores project metadata, source and structured output JSON. `comparisons` stores sample reference and results JSON including manual scores. `test_results` stores inputs, outputs, execution status, manual verification and duration. `settings` stores a single non-sensitive preferences JSON object. Timestamps are SQLite UTC timestamps. Parameterized statements protect user-supplied values.
