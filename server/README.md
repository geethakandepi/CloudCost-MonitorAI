# CloudCost Monitor AI Backend

This folder contains the Node.js, Express.js, and MongoDB API for CloudCost Monitor AI.

## 1. Install dependencies

Run these commands inside the `server` folder:

```bash
npm install express mongoose cors helmet morgan dotenv
npm install -D nodemon eslint
```

Auth dependencies:

```bash
npm install bcryptjs jsonwebtoken
```

Why these packages were chosen:

- `express` handles HTTP routing and middleware.
- `mongoose` connects the app to MongoDB and defines schemas.
- `cors` allows the frontend to call the API safely.
- `helmet` adds common security headers.
- `morgan` logs requests during development.
- `dotenv` loads environment variables from `.env`.
- `bcryptjs` hashes passwords safely before storing them.
- `jsonwebtoken` signs and verifies JWT access tokens.
- `nodemon` restarts the server automatically while developing.
- `eslint` keeps the backend code style and quality consistent.

## 2. Folder structure

- `src/server.js` starts the process and listens on the port.
- `src/app.js` creates and configures the Express app.
- `src/config/db.js` connects to MongoDB.
- `src/routes` contains API route definitions.
- `src/controllers` contains request handlers.
- `src/services` contains business logic.
- `src/repositories` contains data-access functions.
- `src/models` contains Mongoose schemas.
- `src/middleware` contains error and request middleware.
- `src/utils` contains reusable helpers.

## 3. Setup flow

1. Copy `.env.example` to `.env`.
2. Set `PORT`, `MONGODB_URI`, `CLIENT_ORIGIN`, and `JWT_SECRET`.
3. Start MongoDB locally or use a cloud connection string.
4. Run `npm run dev` from the `server` folder.
5. The app connects to MongoDB and then starts the Express server.

## 4. Architecture overview

The backend uses a modular flow:

`route -> controller -> service -> repository -> model -> database`

This keeps each layer focused on one responsibility.

## 5. Middleware flow

The request pipeline in `src/app.js` is:

1. `cors` checks whether the frontend origin is allowed.
2. `helmet` adds security headers.
3. `morgan` logs the request.
4. `express.json()` parses JSON payloads.
5. `express.urlencoded()` parses form data.
6. `validateRegisterRequest` and `validateLoginRequest` reject bad auth payloads early.
7. `protect` verifies JWTs on protected routes.
8. Routes are mounted under `/api/v1`.
9. `notFoundHandler` catches unknown endpoints.
10. `errorHandler` formats all errors into JSON.

## 6. Express request lifecycle

1. A client sends a request to the server.
2. Express runs global middleware in the order it was registered.
3. The request reaches the matching route.
4. The route calls a controller.
5. The controller calls service and repository layers if needed.
6. The response is sent back to the client.
7. If an error occurs, it moves to error middleware.

## 7. Why modular architecture matters

- It keeps code easier to test.
- It makes features easier to extend.
- It reduces duplication across routes.
- It lets teams work on different layers independently.
- It prevents controllers from becoming too large.

## 8. Interview concepts

- Separation of concerns
- Layered architecture
- Middleware order
- Error handling strategy
- CORS and security headers
- Environment-based configuration
- MongoDB schema design with Mongoose
- Request lifecycle in Express
- Scaling a monolith into modules

## 9. Useful API routes

- `GET /health`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/projects`
- `GET /api/v1/dashboard/summary`

## 10. Authentication flow

1. The client sends `name`, `email`, and `password` to `POST /api/v1/auth/register`.
2. Validation middleware checks the payload before it reaches business logic.
3. The service checks whether the email already exists.
4. Mongoose hashes the password with `bcryptjs` before the user is saved.
5. The service generates a signed JWT with the user id, email, and role.
6. The API returns the token and a sanitized user object.
7. For login, the client sends `email` and `password` to `POST /api/v1/auth/login`.
8. The server compares the password against the stored bcrypt hash and returns a new JWT.
9. Protected routes read the token from `Authorization: Bearer <token>` and verify it.
10. If the token is valid, `req.user` is populated and the request continues.

## 11. JWT working

JWTs are signed, tamper-evident tokens. This backend puts the user id in the `sub` claim and signs the token with `JWT_SECRET`. On each protected request, the middleware verifies the signature and expiration before trusting the payload. If anything is modified or expired, verification fails and the server responds with `401`.

## 12. Bcrypt usage

`bcryptjs` hashes passwords with a salt factor before storage, so the raw password never goes into MongoDB. During login, the server uses `bcrypt.compare()` to check the candidate password against the stored hash. That means even if the database is exposed, attackers still do not get plaintext passwords.

## 13. Security best practices

- Keep `JWT_SECRET` strong and out of source control.
- Use HTTPS in production so tokens are not exposed in transit.
- Return only sanitized user data, never the password hash.
- Validate input before touching the database.
- Prefer short-lived access tokens and rotate secrets when needed.
- Protect sensitive routes with JWT middleware.
- Use unique indexes on email to avoid duplicate accounts.
- Keep error messages generic for login failures so they do not reveal whether an email exists.

## 14. Interview questions

- What is the difference between authentication and authorization?
- Why is bcrypt better than storing plain text passwords?
- What is the difference between hashing and encryption?
- How does JWT validation work on the server?
- Why should you keep the JWT secret outside the codebase?
- What does `select: false` do in a Mongoose schema?
- Why is it safer to return a generic login failure message?
- How would you store JWTs in a browser safely?
- How would you rotate JWT secrets without breaking all active users?