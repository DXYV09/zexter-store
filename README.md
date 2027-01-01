# Zexter Store — VELA Clothing Store

A responsive ecommerce storefront for a modern clothing brand, with a product catalog, category filters, sorting, a shopping-bag cart, and Stripe checkout integration.

## Project structure

```text
zexter-store/
├── README.md                  <- you are here
├── .gitignore
└── Downloads/
    └── clothing-store/        <- the store app
        ├── index.html         <- storefront page
        ├── styles.css         <- all styling
        ├── script.js          <- catalog, filters, cart logic
        ├── success.html       <- checkout success page
        ├── cancel.html        <- checkout cancel page
        ├── server.js          <- Express server + Stripe checkout
        ├── package.json
        ├── package-lock.json
        ├── render.yaml        <- Render deployment config
        ├── .env.example       <- environment variable template
        └── README.md          <- app-level notes
```

## Run locally

```bash
cd Downloads/clothing-store
npm install
cp .env.example .env   # add your Stripe test key
npm start
```

Then open http://localhost:3000

For a front-end-only preview without checkout:

```bash
cd Downloads/clothing-store
python -m http.server 8000
```

## Features

- Premium landing page with fashion branding
- Product grid with category filters and sorting
- Add-to-cart flow with quantity controls
- Cart persisted in browser localStorage
- Stripe checkout via the Express server
- Mobile-friendly responsive layout

## Deploy

Configured for Render via `Downloads/clothing-store/render.yaml` (Node runtime, `npm install`, `npm start`). Set `STRIPE_SECRET_KEY` and `PUBLIC_URL` in the Render dashboard.

## Notes

- Never commit a real `.env` file or Stripe secret key — `.gitignore` covers this.
- `node_modules/` is currently committed in the app folder; it can be removed from tracking later since `npm install` recreates it from `package.json`.
