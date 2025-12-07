
# Vehicle Rental System

**Repository:** https://github.com/alamin-87/L2B6-assignment-2

**Live Deployment:** https://vehicle-rental-system-eta.vercel.app/

## Project Overview

Vehicle Rental System is a TypeScript backend API built with Express to manage users, vehicles, and bookings for a rental application. It includes authentication, booking flows, and basic admin operations for vehicles.

## Key Features
- User registration & login (JWT-based authentication)
- Vehicle CRUD (create, list, update, delete)
- Booking creation, retrieval and management
- Basic role-based access controls and middleware for auth & logging

## Technology Stack
- **Node.js** (runtime)
- **TypeScript** (language)
- **Express** (web framework)
- **Database:** Configured via `src/config/db.ts` (commonly MongoDB)
- **Authentication:** JWT

## Setup & Usage

1. Clone the repository

```powershell
git clone https://github.com/alamin-87/L2B6-assignment-2.git
cd "Vehicle Rental System"
```

2. Install dependencies

```powershell
npm install
```

3. Environment variables

Create a `.env` file in the project root. Example values:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/vehicle-rental
JWT_SECRET=your_jwt_secret
```

You can also add a `.env.example` file with the same keys (replace sensitive values with placeholders).

4. Run in development

```powershell
npm run dev
```

5. Build and run for production

```powershell
npm run build
npm start
```

6. API Endpoints (overview)

- `POST /api/auth/register` — register a new user
- `POST /api/auth/login` — login and receive a JWT
- `GET /api/vehicles` — list vehicles
- `POST /api/vehicles` — create a vehicle (protected)
- `GET /api/bookings` — list bookings
- `POST /api/bookings` — create a booking

See controllers in `src/modules/*` for full details on request/response shapes and additional routes.

## Project Structure

- `src/server.ts` — Server bootstrap and listen
- `src/app.ts` — Express app and middleware registration
- `src/config/db.ts` — Database connection and configuration
- `src/middleware` — Authentication and logger middleware
- `src/modules` — Feature modules (auth, user, vehicles, bookings)

## Full API Endpoints

Below is a complete list of endpoints and short request/response examples. Protected routes require `Authorization: Bearer <token>`.

Auth (`src/modules/auth`)
- `POST /api/auth/signup` — Register a new user
	- Body example:
		```json
		{ "name": "Alice", "email": "alice@example.com", "password": "securepassword" }
		```
	- Response example (201):
		```json
		{ "message": "User registered", "user": { "id": "<id>", "email": "alice@example.com", "name": "Alice" } }
		```
- `POST /api/auth/signin` — Login and receive a JWT
	- Body example:
		```json
		{ "email": "alice@example.com", "password": "securepassword" }
		```
	- Response example:
		```json
		{ "token": "eyJhbGci...", "user": { "id": "<id>", "email": "alice@example.com" } }
		```

Users (`src/modules/user`)
- `GET /api/users` — List users (admin)
- `GET /api/users/:id` — Get user by id
- `PUT /api/users/:id` — Update user
- `DELETE /api/users/:id` — Delete user (admin)

Vehicles (`src/modules/vehicles`)
- `GET /api/vehicles` — List vehicles (supports `?page=&limit=&search=`)
- `GET /api/vehicles/:id` — Get single vehicle
- `POST /api/vehicles` — Create vehicle (admin)
	- Body example:
		```json
		{ "make": "Toyota", "model": "Corolla", "year": 2021, "registrationNumber": "ABC-123", "pricePerDay": 45.0, "available": true }
		```
- `PUT /api/vehicles/:id` — Update vehicle (admin)
- `DELETE /api/vehicles/:id` — Delete vehicle (admin)

Bookings (`src/modules/bookings`)
- `GET /api/bookings` — List bookings (admin sees all)
- `GET /api/bookings/:id` — Get booking by id
- `POST /api/bookings` — Create booking
	- Body example:
		```json
		{ "userId": "<user-id>", "vehicleId": "<vehicle-id>", "startDate": "2025-12-20", "endDate": "2025-12-25", "totalPrice": 225.0 }
		```
- `PUT /api/bookings/:id` — Update booking (status, dates)
- `DELETE /api/bookings/:id` — Cancel booking

## Demo Database Collections / Example Data

This project typically uses MongoDB (see `src/config/db.ts`). Use these example documents to seed a demo database or confirm expected shapes.

Users (collection: `users`)

| Field | Type | Example |
|---|---:|---|
| _id | ObjectId | `645a1f...` |
| name | string | `Alice` |
| email | string | `alice@example.com` |
| passwordHash | string | `$2b$10$...` |
| role | string | `user` or `admin` |
| createdAt | ISODate | `2025-12-01T12:00:00Z` |

Example document:
```json
{
	"_id": "645a1f000000000000000001",
	"name": "Alice",
	"email": "alice@example.com",
	"passwordHash": "$2b$10$abcdefghijklmnopqrstuv",
	"role": "user",
	"createdAt": "2025-12-01T12:00:00.000Z"
}
```

Vehicles (collection: `vehicles`)

| Field | Type | Example |
|---|---:|---|
| _id | ObjectId | `645a2b...` |
| make | string | `Toyota` |
| model | string | `Corolla` |
| year | number | `2021` |
| registrationNumber | string | `ABC-123` |
| pricePerDay | number | `45.0` |
| available | boolean | `true` |

Example document:
```json
{
	"_id": "645a2b000000000000000001",
	"make": "Toyota",
	"model": "Corolla",
	"year": 2021,
	"registrationNumber": "ABC-123",
	"pricePerDay": 45.0,
	"available": true
}
```

Bookings (collection: `bookings`)

| Field | Type | Example |
|---|---:|---|
| _id | ObjectId | `645a3c...` |
| userId | ObjectId | `645a1f000000000000000001` |
| vehicleId | ObjectId | `645a2b000000000000000001` |
| startDate | ISODate | `2025-12-20` |
| endDate | ISODate | `2025-12-25` |
| status | string | `confirmed` |
| totalPrice | number | `225.0` |

Example document:
```json
{
	"_id": "645a3c000000000000000001",
	"userId": "645a1f000000000000000001",
	"vehicleId": "645a2b000000000000000001",
	"startDate": "2025-12-20",
	"endDate": "2025-12-25",
	"status": "confirmed",
	"totalPrice": 225.0
}
```

## How to Seed Demo Data (quick)

1. Create a small script `scripts/seed.ts` that connects to your `MONGO_URI` and inserts the example documents above into `users`, `vehicles`, and `bookings` collections.
2. Or use MongoDB Compass / Atlas UI to insert the documents manually.

## Next Steps / Utilities I Can Add
- Add a `.env.example` file to the repo with the environment keys shown above
- Add a `scripts/seed.ts` seeder and an npm script `npm run seed` to populate demo data
- Generate a Postman collection or `curl` examples for the endpoints

## Author & Links

- Personal Portfolio: https://personalportfolioalamin.netlify.app/
- LinkedIn: https://www.linkedin.com/in/alamin87/
- GitHub: https://github.com/alamin-87

