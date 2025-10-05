# Product Explorer — Frontend

Next.js + TypeScript + Tailwind frontend scaffold for the Product Data Explorer assignment (World of Books scraping backend expected).

## Dev

1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Build: `npm run build`

## Environment / Backend contract

The frontend expects the backend to serve these endpoints (simple JSON):

- `GET /api/headings` -> `{ headings: [{ title, slug, description }] }`
- `GET /api/products?category=...&page=1&limit=24` -> `{ products: [ { id, title, description, image, price, sku } ], total }`
- `GET /api/product?id=...` -> `{ product: { id, title, description, image, price, reviews: [...] } }`
- `GET /api/recommendations?id=...` -> `{ recommendations: [...] }`
- `POST /api/history` -> accepts `{ entry: string }` to persist navigation history server-side (optional)

If you already have a backend (the scraper), point `NEXT_PUBLIC_API_BASE` to your backend and adapt fetch URLs if necessary.

## Accessibility & UX

- Uses semantic HTML and focusable links.
- Shows skeletons during loading states.
- Persists user navigation history in localStorage and posts to `/api/history` for server persistence.

## Deployment

This project deploys easily to Vercel or Netlify (ensure `NEXT_PUBLIC_API_BASE` is set if you host backend elsewhere).

---

If you'd like, I can also:
- add unit tests (vitest + react-testing-library)
- wire up a small mock API server under `/pages/api` for local dev (I can include that)
- produce screenshots for the final deliverable
