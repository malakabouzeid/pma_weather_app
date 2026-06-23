# Full Stack Weather Application

Full stack weather app built for the AI Engineer Intern technical assessment. It satisfies both the frontend and backend tracks by combining a guided React search experience with a Node.js, Express, MongoDB, and Mongoose API.

## Features

- Search weather by city, town, country, zip/postal code, landmark, or GPS coordinates.
- Guided input examples: `Try Cairo, Egypt`, `New York 10001`, and `40.7128,-74.0060`.
- Frontend validation before requests are sent.
- Browser geolocation with permission, unsupported-browser, and API error handling.
- Real current weather from Open-Meteo.
- 5-day forecast from Open-Meteo forecast data.
- Automatic database save after successful search.
- Saved weather history with read, update, and delete actions.
- Leaflet map for the selected location.
- YouTube location video links for the selected place.
- Export saved records as JSON, CSV, or PDF.
- About section with developer information and Product Manager Accelerator context.

## Tech Stack

Frontend:
- React.js
- JavaScript
- CSS
- HTML
- React Router
- Axios
- Leaflet and React Leaflet
- Lucide React icons

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- Open-Meteo Forecast API
- Open-Meteo Geocoding API
- OpenStreetMap Nominatim API
- YouTube search links
- json2csv
- PDFKit

## Project Structure

```text
frontend/
  src/
    components/
    hooks/
    pages/
    services/
    utils/
backend/
  controllers/
  middleware/
  models/
  routes/
  services/
```

## Installation

1. Install root helper dependencies:

```bash
npm install
```

2. Install frontend and backend dependencies:

```bash
npm run install:all
```

Or install separately:

```bash
npm install --prefix frontend
npm install --prefix backend
```

3. Create environment files:

```bash
copy .env.example backend\.env
copy .env.example frontend\.env
```

On macOS/Linux:

```bash
cp .env.example backend/.env
cp .env.example frontend/.env
```

4. Fill in the required values:

- `MONGODB_URI`
- `VITE_API_BASE_URL`
- `VITE_DEVELOPER_NAME`

The included `backend/.env` is set up for MongoDB Atlas.
If `MONGODB_URI` is not set, the backend uses `mongodb://127.0.0.1:27017/weather_app`.
Weather, geocoding, maps, and YouTube location links run without API keys.

## Running The App

Start both apps:

```bash
npm run dev
```

Start backend only:

```bash
npm run dev:backend
```

Start frontend only:

```bash
npm run dev:frontend
```

Default URLs:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Documentation

Weather:
- `GET /api/weather/:location?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` fetches real weather, forecast, map coordinates, and YouTube videos.
- `POST /api/weather` saves a weather request.
- `GET /api/history` reads saved requests.
- `PUT /api/weather/:id` updates editable saved fields.
- `DELETE /api/weather/:id` deletes a saved request.

Exports:
- `GET /api/export/json`
- `GET /api/export/csv`
- `GET /api/export/pdf`

## Database Explanation

MongoDB stores each successful weather request with the searched location, resolved coordinates, optional date range, current weather payload, 5-day forecast summary, related videos, and timestamp.

## CRUD Explanation

- Create: successful searches are automatically saved by the frontend through `POST /api/weather`.
- Read: saved requests are displayed from `GET /api/history`.
- Update: saved records can update location notes and date range through `PUT /api/weather/:id`.
- Delete: records can be removed through `DELETE /api/weather/:id`.

## Export Explanation

The backend exports saved weather request records in JSON, CSV, and PDF formats. CSV is generated with `json2csv`; PDF is generated with `pdfkit`.

## Product Manager Accelerator

This app includes an About section describing Product Manager Accelerator and explains that the project was created for the AI Engineer Intern technical assessment.

## Final Submission Notes

- Keep `.env` files out of GitHub.
- Make the GitHub repository public or invite the requested collaborators if private.
- Include a short demo video that shows the app, code, CRUD flow, and exports.
