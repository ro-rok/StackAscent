# StackAscent: brand and what changed

## Brand

| | |
|---|---|
| Name | **StackAscent**, one word, capital S and A, no "AI" |
| Tagline | Solve. Learn. Ascend. |
| Second line | More skill. Less help. |
| Description | Adaptive Coding Interview Preparation Platform |
| Idea | Progressive learning, steady practice, solving on your own, arriving ready |

The brand uses the Ascend design as it is: Familjen Grotesk, ink `#1b1d2a` and action blue `#3b4bd8` by day,
`#ecedf8` and `#aab4ff` by night. The gold "help used" colour keeps that one meaning and is not a brand colour.

## Logo

Five concepts, drawn for this project: **Summit Layers**, **Brace Peak**, **Switchback**, **SA Ridge** and
**Rising Frames**. The owner chose **Summit Layers** on 2026-12-27. To see all five in place:

```bash
cd frontend && node brand/preview.mjs
```

To switch later, which rewrites the favicon, app icons, social card, manifest and README logos:

```bash
cd frontend && node brand/apply.mjs 3
```

The marks have not been searched against registered trademarks or existing logos. Do that before relying on one.

## Changed

- **Site and app:** name in the header, footer, app bar, page titles, legal and help text, error messages and FAQ.
- **Taglines:** above the home headline and in the footer.
- **Icons and metadata:** new favicon, touch icon, 192 and 512 icons, web app manifest, description, Open Graph and
  social card.
- **API:** service title and name, the tutor's identity in its prompt, two notes shown to learners, the
  `User-Agent` sent to GitHub and LeetCode, and `https://stackascent.vercel.app` added to the default allowed origins.
- **Prompt version** moved to `2026-12-27.1` because the prompt text changed. Cached hints are made again. The live
  Groq results in [EVALUATION.md](EVALUATION.md) were recorded before this, on prompts that differ only in the name.
- **Documents:** README and the guides that describe the product.

## Kept on purpose

| Kept | Why |
|---|---|
| Database name `grindmate-db`, test and demo database names | Renaming would point the service at an empty database |
| Browser storage keys `gm-*` | Renaming would lose saved drafts and sign-ins |
| Cookie names, API routes, environment variable names | Contracts with what is already deployed |
| Log channel name `grindmate` | Internal; log filters may use it |
| Source name "Existing GrindMate data" in the catalog migration | It is written into migration records, which are history. It shows as the source of data carried over by that migration |
| Repository address `ro-rok/GrindMate.AI`, including the issues link | Only the owner can rename the repository |
| `grind-mate-ai.vercel.app` and `grindmate-ai.onrender.com` | Live addresses |
| `leetcode-tracker-frontend/` and the Rails files | The earlier versions. The old React app is still what the public address serves, and it still says GrindMate until the site is switched |
| "Ascend" | The name of the design, not shown as a product name |

## GitHub drafts

**Repository name:** `StackAscent`

**Description:**

> StackAscent helps software engineers prepare for technical interviews through company-specific coding questions, six levels of progressive AI assistance, personalised preparation plans and adaptive spaced repetition.

**Website:** `https://stackascent.vercel.app` once it works. The one set now, `grindmate-ai.vercel.app`, is dead.

**Topics:** `interview-preparation` `fastapi` `mongodb` `spaced-repetition` `llm` `coding-interviews`

**Social preview:** upload [`brand/social-card.png`](brand/social-card.png) under Settings → General.
