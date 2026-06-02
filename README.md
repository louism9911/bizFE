# BizFE — Business Directory Frontend

Angular frontend for a business directory application. Users can browse businesses, view locations on Google Maps, check local weather, and leave reviews. Connects to a REST API backend.

## Tech Stack

- **Framework:** Angular 20
- **Language:** TypeScript
- **Styling:** Bootstrap 5, Less
- **Maps:** Google Maps (via `@angular/google-maps`)
- **APIs:** OpenWeatherMap (weather), API Ninjas (lorem ipsum)
- **Auth:** JWT with HTTP interceptor

## Features

- **Business listing** — paginated list with name, town, and rating
- **Business detail** — description, embedded Google Map with marker, live weather display with colour-coded temperature
- **Reviews** — users can read and submit reviews with star ratings, validated with reactive forms
- **Authentication** — JWT login/logout with token stored in session storage, auth status observable across components, HTTP interceptor auto-attaches tokens
- **Navigation** — responsive navbar with conditional login/logout button

## Pages

| Route | Component | Description |
|---|---|---|
| `/` | Home | Landing page |
| `/businesses` | Businesses | Paginated business list |
| `/businesses/:id` | Business | Detail view with map, weather, reviews |
| `/login` | Login | JWT authentication form |

## Architecture

```
src/app/
├── components/
│   ├── home/           # Landing page
│   ├── businesses/     # Paginated business list
│   ├── business/       # Detail view (map, weather, reviews, review form)
│   ├── login/          # JWT login form
│   └── navigation/     # Navbar with auth-aware login/logout
├── services/
│   ├── web-service.ts      # HTTP calls to backend API (CRUD, reviews)
│   ├── business-data.ts    # Local JSON data + weather/lorem APIs
│   ├── auth.service.ts     # JWT auth (login, logout, token management)
│   └── auth.interceptor.ts # Auto-attaches JWT to outgoing requests
```

## Backend API

The app expects a REST API running at `http://localhost:5050` with the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1.0/businesses?pn=&ps=` | Paginated business list |
| `GET` | `/api/v1.0/businesses/:id` | Single business |
| `GET` | `/api/v1.0/businesses/:id/reviews` | Reviews for a business |
| `POST` | `/api/v1.0/businesses/:id/reviews` | Submit a review |
| `GET` | `/api/v1.0/login` | Login (Basic Auth → JWT) |
| `GET` | `/api/v1.0/logout` | Logout (invalidate token) |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/louism9911/bizFE.git
cd bizFE

# Install dependencies
npm install

# Start dev server
ng serve
```

Open `http://localhost:4200`. The backend API must be running on port 5050 for data to load.

## API Keys

The app uses external APIs that require keys:

- **Google Maps** — add your key in `index.html` or the Google Maps script
- **OpenWeatherMap** — used in `business-data.ts` for live weather
- **API Ninjas** — used in `business-data.ts` for lorem ipsum text

## License

Open-sourced under the [MIT License](https://opensource.org/licenses/MIT).
