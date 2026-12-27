# Moving to the StackAscent address

Nothing here has been done yet. Every step changes production, so each one is the owner's to take or approve.

## Where things stand (2026-12-27)

| Piece | State |
|---|---|
| API | Live at `https://grindmate-ai.onrender.com`, built from `master`, still answering as "GrindMate API" until this branch is merged |
| Public site | `https://grind-mate-ai.vercel.app` still serves the **old React app**: the Vercel project's Root Directory has not been switched to `frontend` |
| `https://stackascent.vercel.app` | Answers `DEPLOYMENT_NOT_FOUND`, so nothing is deployed there. **Not confirmed as available**: that is only known when the owner adds it to the project |
| API access from the new address | Refused today (a preflight from `https://stackascent.vercel.app` answers 400) |

The address could not be checked through the Vercel project itself: the Vercel command line on this computer is signed in
to a different account (team `interview-notes`) than the one that owns the project.

`stackascent.com` is held by a domain marketplace (BrandBucket name servers). `stackascent.dev` and `stackascent.io`
had no name servers, which suggests but does not prove they are unregistered. A web search found no product called
StackAscent. None of this is a trademark check.

## Settings

| Setting | Value |
|---|---|
| Frontend URL | `https://stackascent.vercel.app` (Vercel, Root Directory `frontend`, no build or output overrides) |
| `VITE_API_URL` (Vercel, Production) | `https://grindmate-ai.onrender.com` |
| `SITE_URL` (Vercel, optional) | `https://stackascent.vercel.app`. Without it the build uses Vercel's production address for share tags |
| `FRONTEND_ORIGINS` (Render) | `https://stackascent.vercel.app,https://grind-mate-ai.vercel.app` |
| Authentication callbacks | None. Sign-in is email and password; password reset uses a security question; there is no OAuth or email |
| API address, database, cookie names, environment variable names | Unchanged |

`FRONTEND_ORIGINS` matters twice: it is the CORS list and the list the CSRF check accepts. If it is set on Render, the
value there wins over the new default in `app/config.py`, so it must be edited. An origin has no trailing slash.

## Order of work

- [ ] 1. Review this branch and merge it to `master`. Render redeploys the API (use **Deploy latest commit** if it does not).
- [ ] 2. In Vercel: **Settings → Build and Deployment → Root Directory** `frontend`; check `VITE_API_URL`; redeploy without the build cache.
- [ ] 3. Check the site on the **current** address first: sign in, open a question, take one hint, refresh.
- [ ] 4. In Vercel: **Settings → Domains → Add** `stackascent.vercel.app`. Keep `grind-mate-ai.vercel.app` attached.
      If Vercel refuses the name, stop and choose another.
- [ ] 5. In Render: set `FRONTEND_ORIGINS` as above and redeploy.
- [ ] 6. On the new address: sign up or sign in, save a draft, sign out. Share the link somewhere private and check the card.
- [ ] 7. Weeks later, decide on the redirect below.
- [ ] 8. Optional: rename the GitHub repository and set its description and website (drafts in [REBRAND.md](REBRAND.md)).

## The previous address

Do not delete the project or remove the old domain. Both addresses can serve the same build.

**Do not redirect the old address straight away.** A browser keeps saved data per address, and a redirect makes the old
address's data unreachable. When you do redirect, use a temporary (307) redirect first, then a permanent one.

## What a learner notices on the new address

| Kept in the old address's browser storage | Effect |
|---|---|
| Sign-in (`gm-user`, `gm-csrf` and, in the old React app, `currentUser`, `csrf_token`) | Sign in once again. The account is the same |
| Drafts, notes and approach of signed-in learners | Saved to the account by the new app, so they return after signing in |
| Anything written while signed out, and tutor conversation copies | Stays on the old address only |
| Theme, clouds, filters, panel width | Back to defaults |
| Favourite questions and companies, timers in the old React app (`favs`, `favoriteCompanies`, `filters`) | The new app does not read them, on either address |

The new app keeps its `gm-` storage keys on purpose: renaming them would lose saved data for no visible gain.

## Things that depend on each other

- The session cookie belongs to the API's address, and the site is on another one, so browsers treat it as a
  third-party cookie. Safari and strict privacy settings can block it. This was already true before the rename, and
  signing in has **not been tested** on the live address or in Safari. A custom domain for both would remove the problem.
- Render's free tier sleeps; the first request can take most of a minute.

## Going back

Remove the new domain in Vercel and take it out of `FRONTEND_ORIGINS`. To return to the old React app, set Root Directory
to `leetcode-tracker-frontend`. No data changes in any of these steps.
