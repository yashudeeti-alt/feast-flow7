# FeastFlow — EventEats Exchange

A responsive catering planner demo with menu selection, budget tracking, live quote estimates, sample vendor comparison, and tasting request forms.


## Run locally
1. Install Node.js 18 or later.
2. Open this folder in VS Code.
3. In the terminal run `npm install`.
4. Run `npm start`.
5. Visit http://localhost:3000.

Run tests with `npm test`.

## API
- `GET /api/health` — service health
- `GET /api/vendors` — seeded vendor list
- `GET /api/menu` — seeded menu items
- `POST /api/quotes` — calculate and persist a quotation
- `POST /api/tastings` — validate and persist a tasting request


## Data and design
SQLite is initialized automatically on first start. Database tables are vendors, menu_items, tasting_requests, and quotations. Pricing logic is isolated in `server/services/pricing.js` and covered by Node's built-in test runner. Frontend mock vendor/menu rendering remains available for offline static demo fallback.


## Demo disclaimer
Vendor details, reviews, rates, and tasting bookings are sample data. Requests are saved locally to the project database; no real caterer is contacted.
