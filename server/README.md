# George Portfolio AI Backend

FastAPI backend for the portfolio's grounded AI assistant.

## Provider

The backend uses Groq through its OpenAI-compatible API endpoint:

`https://api.groq.com/openai/v1`

Recommended production model: `openai/gpt-oss-20b`.

## Local setup

```powershell
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
```

Configure `GROQ_API_KEY` in the server environment. Never put it in React/Vite environment variables.

Run:

```powershell
uvicorn main:app --reload --port 8000
```

The assistant endpoint is:

`POST /api/assistant`

Health check:

`GET /health`

## Frontend

Set the frontend environment variable:

```text
VITE_PORTFOLIO_AI_ENDPOINT=http://localhost:8000/api/assistant
```

## Security

See `SECURITY.md` for the OWASP-oriented security baseline and production hardening guidance.

## Regression tests

From the repository root, run the frontend routing tests:

```bash
npm test
```

From the repository root, run the backend knowledge tests:

```bash
python -m unittest discover -s server -p "test_*.py"
```

The GitHub Actions workflow runs both test suites for pull requests targeting `main`.

## George Knowledge Engine

The public-safe knowledge source lives in `../knowledge/library.json`. Both the frontend assistant and FastAPI backend retrieve from this same file. The first retrieval implementation uses deterministic lexical ranking with field boosts and metadata filtering; no vector database or embedding service is required.

The backend exposes `GET /api/knowledge/health` for a lightweight retrieval health check. The assistant only calls the LLM when relevant public evidence has been retrieved. Unsupported questions receive an explicit abstention response.

Run all backend tests from the repository root:

```bash
python -m unittest discover -s server -p "test_*.py"
```
