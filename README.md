# mama-put

Simple Express + MongoDB (Atlas) demo for inserting food documents (single and bulk).

## Features
- POST `/api/foods` — single insert (expects `{ name, price }`) → returns 201
- POST `/api/foods/bulk` — insert many (expects an array of `{ name, price }`) → returns inserted info
- GET `/api/foods` — list sample items
- `Public/demo.html` — browser UI to test single & bulk inserts

## Setup
1. Copy `.env.example` → `.env` and set your `MONGODB_URI` (do NOT commit `.env`).
2. Install dependencies:

```bash
npm install
```

3. Start server (dev):

```bash
npm run dev
```

4. Open demo: http://localhost:3000/demo.html

## Tests / quick checks
- `node test/check_db.js` — prints a sample and count from the `foods` collection.
- `node test/single_test.js` — sends a single-insert request to the local server.
- Use Postman or curl to POST to `/api/foods` or `/api/foods/bulk`.

## Notes
- Keep credentials secret (use `.env` and add it to `.gitignore`).
- For production: add validation, auth, and rate-limiting.

---
If you want, I can initialize a git repo and push this to GitHub (I can create the remote for you if you want me to).