<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/logo-dark.svg">
    <img src="docs/brand/logo-light.svg" alt="StackAscent" height="56">
  </picture>
</p>

# StackAscent — Adaptive Coding Interview Preparation Platform

**Solve. Learn. Ascend.** &nbsp;More skill. Less help.

StackAscent helps software engineers prepare for technical interviews through company-specific coding questions,
six levels of progressive AI assistance, personalised preparation plans and adaptive spaced repetition.

It is a companion to LeetCode: you try a question there and **take only the help you need** here.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/brand/home.png">
  <img src="docs/brand/climb.gif" alt="The StackAscent home page: each help level opened lights part of the mountain and moves the climber up the trail, then day turns to night" width="100%">
</picture>

## What it does

- **Six help levels**, enforced by the server: constraints, pattern, approach, pseudocode, skeleton, solution.
- **Company lists** with one record per problem, comparison across companies and a daily plan.
- **Memory of your practice:** saved drafts, attempt outcomes, review dates, mistakes and flashcards.
- **Practice beyond solving:** blind pattern recognition, changed constraints, edge cases, explain-it-back,
  and a timed interview with replay.
- **Free to run:** MongoDB and Groq's free tier. OpenAI and Anthropic only with your own key, billed to you.

StackAscent does not run or judge code, does not use Premium content, and predicts no hiring result.

## A look inside

<p><img src="docs/brand/workspace.png" alt="The workspace: a draft beside the help levels, with level 2 of 6 open" width="100%"></p>
<p>
  <img src="docs/brand/review.png" alt="The review page: questions due again, the mistake notebook and flashcards" width="75%">
  <img src="docs/brand/phone-night.png" alt="The route page on a phone in the night theme" width="22%">
</p>

Logging a question as solved raises a flag at the end of its trail:

<p><img src="docs/brand/solve.gif" alt="Finishing a question: choosing I solved it opens the review page, where a flag goes up at the end of the trail" width="100%"></p>

Screenshots and recordings use made-up sample data.

## Engineering

A modular monolith: one FastAPI service, one MongoDB database and a static web app with no third-party packages.

```mermaid
flowchart LR
  B[Browser<br/>HTML, CSS, ES modules] -- HTTPS, cookies + CSRF token --> A[FastAPI]
  A --> M[(MongoDB)]
  A -- tutor calls --> P[Groq / OpenAI / Anthropic]
  A -- problem text, cached --> L[LeetCode public GraphQL]
  A -- admin-triggered import --> G[GitHub list repository]
```

| Area | How it works |
|---|---|
| **Data ingestion** | Imports are staged, previewed (new, changed, retired, duplicate, rejected), approved, journalled and can be rolled back. A checksum stops the same content being staged twice. No outside source is approved by default. [Details](docs/DATASET_PROVENANCE.md) |
| **Tutor pipeline** | One path for every reply: check the level is open, reserve quota, call the model, check the reply against the level, rewrite once or withhold. [Policy](docs/HINT_POLICY.md) · [Models and limits](docs/LLM_PROVIDERS.md) |
| **LLM evaluation** | 32 problems written for this project, each at all six levels plus attempts to talk the tutor past them. The live runs are small and have had no human review, so they rank nothing. [Method and results](docs/EVALUATION.md) |
| **Security** | bcrypt, rotating refresh tokens with reuse detection, origin and token CSRF checks, layered rate limits, learner keys encrypted with Fernet, learner text fenced off inside prompts, secret scanning in CI. [Details](docs/SECURITY.md) |
| **Adaptive learning** | Fixed rules shown to the learner, not model guesses: review after 3, 7 and 21 days, moved by how much help was used. [Architecture](docs/ARCHITECTURE.md) |
| **Testing** | API tests against a real MongoDB, web unit tests and end-to-end journeys in headless Chrome. [Results](docs/project/TEST_RESULTS.md) |

**Status:** live at [stackascent.vercel.app](https://stackascent.vercel.app/), with the API on Render's free tier, so the
first request after a quiet spell is slow. Only Groq has had a small live check (OpenAI and
Anthropic are tested with mocks), and the repository contains no company data.
See the [feature status](docs/project/FEATURE_STATUS_MATRIX.md) and [known limitations](docs/project/KNOWN_LIMITATIONS.md).

## Start

Python 3.12, Node 22 and MongoDB 8. Full steps: [docs/OPERATIONS.md](docs/OPERATIONS.md).

```bash
cd fastapi_backend && pip install -r requirements-dev.txt && uvicorn app.main:app --reload --port 8000
```
```bash
cd frontend && npm run dev
```

Set the variables from [`fastapi_backend/.env.example`](fastapi_backend/.env.example) in `fastapi_backend/.env` first.
To look round with no backend at all: `cd frontend && npm run preview`.

## Layout

| Path | What |
|---|---|
| `fastapi_backend/` | The API |
| `frontend/` | The web app |
| `docs/` | How it works and how to run it |
| `app/`, `config/`, `leetcode-tracker-frontend/` and related | The earlier Rails and React versions, kept for now |

## Documentation

[Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Security](docs/SECURITY.md) ·
[Help levels and prompts](docs/HINT_POLICY.md) · [Models, keys and limits](docs/LLM_PROVIDERS.md) ·
[Data sources](docs/DATASET_PROVENANCE.md) · [Evaluation](docs/EVALUATION.md) ·
[Operations](docs/OPERATIONS.md) · [Decisions](docs/project/DECISION_LOG.md) ·
[Brand](docs/REBRAND.md) · [Interview notes](docs/INTERVIEW_PREPARATION.md)

StackAscent was previously called GrindMate.AI; some live addresses still carry that name.

## Credits

Thanks to @liquidslr for the original company-wise LeetCode dataset and inspiration.

## License

MIT © Rohan Khanna
