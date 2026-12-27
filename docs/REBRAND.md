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

The mark is **Summit Layers**, drawn for this project and chosen by the owner on 2026-12-27 from five concepts. The others
are in Git history. To redraw the favicon, app icons, social card, manifest and README logos after editing it:

```bash
cd frontend && node brand/apply.mjs 1
```

The mark has not been searched against registered trademarks or existing logos. Do that before relying on one.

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
| `grind-mate-ai.vercel.app` and `grindmate-ai.onrender.com` | Live addresses |
| The Rails files | The earlier version |
| "Ascend" | The name of the design, not shown as a product name |

## GitHub

Done on 2026-12-27: the repository was renamed to `ro-rok/StackAscent` (old links redirect), with the description,
topics, social preview image and the profile page's project entry updated.

**Website:** set to `https://stackascent.vercel.app/`.
