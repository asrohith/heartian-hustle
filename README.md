# Heartian Hustle 3.0 – live tables (SH East)

Static site: football and badminton tables, admin page at `/#admin`.
Scores are stored in Firebase (Firestore + Email/Password auth).

## Files
- `src/index.html` – the website (contains no keys)
- `build.js` – creates `dist/` and injects keys from `.env`
- `.env` – real keys (never commit; listed in `.gitignore`)
- `.env.example` – template with fake values

## Run locally
1. Copy `.env.example` to `.env` and fill in the values
2. `npm run build`
3. Open `dist/index.html`

## Deploy on Render (Static Site)
- Build Command: `npm run build`
- Publish Directory: `dist`
- Add the 5 variables from `.env.example` under Environment
