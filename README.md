# CloudCost Monitor AI

Production-focused cloud engineering platform for estimating, comparing, and optimizing infrastructure cost.

## Architecture

The application is split into a React frontend and a Node.js backend.

Frontend flow:

`Route -> Layout -> Page -> UI components -> API client -> Backend`

Backend flow:

`Route -> Validation middleware -> Controller -> Service -> Repository -> Model -> MongoDB`

This separation keeps the UI thin, keeps business logic testable, and lets the platform scale without turning controllers into monoliths.

## Folder structure

- `src/components` contains reusable UI and layout building blocks.
- `src/pages` contains route-level screens such as dashboard and architecture planner.
- `src/routes` contains the React Router wiring.
- `src/services` centralizes Axios calls and API wrappers.
- `src/context` contains shared client state such as theme.
- `src/data` stores navigation and other static app metadata.
- `src/hooks` contains shared React hooks.
- `src/styles` contains global Tailwind and background styling.
- `server/src/controllers` handles request/response logic.
- `server/src/services` contains business rules and calculations.
- `server/src/repositories` isolates database access.
- `server/src/models` contains Mongoose schemas.
- `server/src/middleware` contains auth, validation, and error handling.
- `server/src/routes` defines API endpoints.

## Dependencies

Frontend:

- `react` renders the UI.
- `react-router-dom` handles routing.
- `axios` calls the backend.
- `recharts` renders charts.
- `tailwindcss` powers the design system.

Backend:

- `express` serves the API.
- `mongoose` maps objects to MongoDB.
- `bcryptjs` hashes passwords.
- `jsonwebtoken` signs auth tokens.
- `cors` allows the frontend origin.
- `helmet` adds security headers.
- `morgan` logs requests.
- `dotenv` loads environment variables.

## Core product flow

1. The user signs in.
2. The dashboard shows spend, alerts, and optimization signals.
3. The architecture planner lets the user select cloud provider and services.
4. The pricing API estimates monthly spend.
5. The app compares AWS, Azure, and GCP.
6. The architecture is stored in MongoDB for later review.
7. Optimization suggestions are generated alongside the estimate.

## Key routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/architectures`
- `POST /api/v1/architectures/estimate`
- `POST /api/v1/architectures`

## Notes for interviews

- Use layered architecture to keep the codebase maintainable.
- Keep expensive business rules in services, not controllers.
- Validate input early to reduce database and security risk.
- Store only hashed passwords.
- Use JWT for stateless auth.
- Save architecture history so users can compare changes over time.
- Treat cost estimation as deterministic business logic first, then replace rates with real pricing feeds later.
