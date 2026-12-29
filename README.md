# Campus Loop · Campus Lost and Found Portal

**Abhishek Bhardwaj** · **2500320100041** · ABES Engineering College · FSD MT2

## Live deployment

**Render** · [https://campus-loop-2500320100041.onrender.com](https://campus-loop-2500320100041.onrender.com)

Reports persist in MongoDB Atlas in the **CampusLostFoundDB** database, **items** collection. Render supplies the connection through the private `MONGODB_URI` environment variable. The app starts only after MongoDB connects. If the connection fails, check the Atlas user permissions, network access and Render environment settings.

Report a missing item, search for a match, and track the handover to its owner. The dashboard shows the five most recent reports and totals for all, lost, found, open and returned items.

[Deploy to Render](https://render.com/deploy?repo=https://github.com/abhi04shek1207/fsd3-mt2) · [Source code](https://github.com/abhi04shek1207/fsd3-mt2)

## Project structure

| Path | Responsibility |
| --- | --- |
| frontend/src/pages/ | Dashboard, Report Item, Browse Items and Item Details |
| frontend/src/components/ | Navigation, form, list and status badges |
| frontend/src/services/ | Fetch requests and loading states |
| backend/config/ and backend/models/ | MongoDB connection and Mongoose schema |
| backend/routes/ and backend/controllers/ | Express endpoints, validation and dashboard aggregation |
| backend/test/ | Integration test using an isolated local database |
| render.yaml | One Node web service for the React build and REST API |

## Run locally

Use Node.js 22 or 24, npm and a running MongoDB server. From the repository root, run each command on its own line.

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
npm start --prefix backend
```

Open [Campus Loop](http://localhost:5000). The backend uses local MongoDB on port 27017 and stores reports in **CampusLostFoundDB.items**. To use Atlas, copy backend/.env.example to backend/.env and set MONGODB_URI privately. Never put credentials in frontend variables.

For hot reload, leave the API running and use `npm run dev --prefix frontend` in a second terminal. Visit [Vite](http://localhost:5173). Vite forwards /api to port 5000.

## Demo walkthrough

1. Select **Report item** and enter a lost or found item. New reports start as **Open**.
2. Search by item name and combine type, category and status filters. Dashboard counts also open filtered results.
3. Open the report to see contact information, edit details or mark it **Claimed** and then **Returned**.
4. Check the updated dashboard totals. Deleting a report requires confirmation.

Use fictional contact details for demonstrations. This lab app has no account system. Anyone with access can read report details, change status, edit or delete a report. Add authentication and ownership checks before using real student data.

## REST API

| Method | Route | Action |
| --- | --- | --- |
| POST | /api/items | Create an open report (201) |
| GET | /api/items | List newest first. Optional search, reportType, category and status parameters |
| GET | /api/items/:id | Read one report with contact details |
| PUT | /api/items/:id | Update one or more fields, including status |
| DELETE | /api/items/:id | Remove a report (204) |
| GET | /api/dashboard | Get all five counters |
| GET | /api/health | Check database connectivity |

Invalid fields or malformed IDs return 400. Missing reports return 404.

### Example POST body

```json
{
  "itemName": "Blue backpack",
  "description": "Small canvas bag with a yellow zip",
  "reportType": "Lost",
  "category": "Bags",
  "location": "Central library",
  "reportDate": "2026-12-29",
  "studentName": "Demo Student",
  "rollNumber": "TEST01",
  "contactEmail": "student@example.org"
}
```

## Test

With local MongoDB running, use `npm test --prefix backend`. The test creates a temporary database, verifies validation, search, updates, statistics and deletion, then drops only that test database.

## Render deployment

1. Open the **Deploy to Render** link above and connect this repository. Use the Blueprint in the repository root.
2. Supply MONGODB_URI as a secret with a MongoDB user limited to read/write on CampusLostFoundDB. Allow the service's outbound addresses in Atlas.
3. Apply the Blueprint. Express serves the Vite build and API on one origin. No separate frontend URL is needed.
4. Check /api/health and /api/dashboard on the assigned Render domain, then create and remove a sample report.
