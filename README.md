
# Vehicle Rental System

**Repository:** https://github.com/alamin-87/L2B6-assignment-2

**Live Deployment:** https://vehicle-rental-system-eta.vercel.app/

## 📋 Table of Contents
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Authentication & Authorization](#authentication--authorization)
- [Middleware](#middleware)
- [Development Workflow](#development-workflow)
- [Contributing](#contributing)
- [Author](#author)

---

## Project Overview

Vehicle Rental System is a comprehensive TypeScript backend API built with Express.js to manage users, vehicles, and bookings for a rental application. The system provides RESTful endpoints for user authentication, vehicle management, and booking operations with role-based access control.

### Purpose
This application serves as the backend for a vehicle rental platform, enabling:
- Customer registration and authentication
- Vehicle catalog management with availability tracking
- Booking creation and management with pricing calculations
- Admin functionality for system management

## Key Features
- ✅ User registration & login with JWT-based authentication
- ✅ Role-based access control (user, admin)
- ✅ Vehicle CRUD operations (create, read, update, delete) with inventory management
- ✅ Booking creation, retrieval, and management with status tracking
- ✅ Middleware for authentication and request logging
- ✅ Error handling and validation
- ✅ PostgreSQL database integration
- ✅ Production-ready configuration

## Technology Stack

### Core
- **Node.js** (JavaScript runtime)
- **TypeScript** (Type-safe JavaScript)
- **Express.js** (Web framework)

### Database & ORM
- **PostgreSQL** (Relational database)
- **pg** (PostgreSQL client)

### Authentication & Security
- **JWT** (JSON Web Tokens) - for stateless authentication
- **bcryptjs** - for password hashing

### Development Tools
- **tsx** (TypeScript executor) - for development
- **TypeScript Compiler** (tsc) - for production builds

### Supporting Libraries
- **dotenv** - Environment variable management
- **jsonwebtoken** - JWT creation and verification

### Type Definitions
- @types/express
- @types/jsonwebtoken
- @types/pg

---

## Project Structure

The project follows a modular architecture pattern for better maintainability and scalability:

```
Vehicle Rental System/
├── src/
│   ├── server.ts                 # Server entry point and initialization
│   ├── app.ts                    # Express app setup and middleware configuration
│   ├── config/
│   │   ├── db.ts                 # Database connection and initialization
│   │   └── index.ts              # Configuration exports
│   ├── middleware/
│   │   ├── auth.ts               # JWT authentication middleware
│   │   └── logger.ts             # HTTP request logging middleware
│   ├── modules/                  # Feature modules
│   │   ├── auth/
│   │   │   ├── auth.controller.ts    # Authentication endpoints
│   │   │   ├── auth.service.ts       # Authentication business logic
│   │   │   └── auth.route.ts         # Route definitions
│   │   ├── user/
│   │   │   ├── user.controller.ts    # User management endpoints
│   │   │   ├── user.service.ts       # User business logic
│   │   │   └── user.routes.ts        # Route definitions
│   │   ├── vehicles/
│   │   │   ├── vehicle.controller.ts # Vehicle endpoints
│   │   │   ├── vehicle.service.ts    # Vehicle business logic
│   │   │   └── vehicle.route.ts      # Route definitions
│   │   └── bookings/
│   │       ├── booking.controller.ts # Booking endpoints
│   │       ├── booking.service.ts    # Booking business logic
│   │       └── booking.routes.ts     # Route definitions
│   └── types/
│       └── express/
│           └── index.d.ts        # Express type extensions
├── package.json                  # Project dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── vercel.json                   # Vercel deployment configuration
└── README.md                     # This file
```

### Directory Breakdown

#### `/src`
Main source code directory containing all application logic.

#### `/src/config`
- **db.ts** - PostgreSQL database connection setup
- **index.ts** - Exports configuration variables

#### `/src/middleware`
- **auth.ts** - Verifies JWT tokens and attaches user info to requests
- **logger.ts** - Logs incoming HTTP requests with timestamp and method

#### `/src/modules`
Each module is self-contained with its own controller, service, and routes:
- **Controller** - Handles HTTP request/response
- **Service** - Contains business logic and database operations
- **Routes** - Defines API endpoints

**Modules:**
- **auth** - User registration and login
- **user** - User profile management
- **vehicles** - Vehicle catalog management
- **bookings** - Booking operations

#### `/src/types`
- **express/index.d.ts** - Type declarations for Express extensions (e.g., custom request properties)

---

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- PostgreSQL 12+ running locally or accessible via connection string
- Git for cloning the repository

### Step 1: Clone the Repository

```bash
git clone https://github.com/alamin-87/L2B6-assignment-2.git
cd "Vehicle Rental System"
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- **express** - Web server framework
- **typescript** - Type safety
- **pg** - PostgreSQL client
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT handling
- **dotenv** - Environment variables
- **tsx** - TypeScript runner (dev)

### Step 3: Configure Environment Variables

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/vehicle_rental
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=vehicle_rental

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d

# Application URL
APP_URL=http://localhost:3000
```

### Optional: Create `.env.example`

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://username:password@localhost:5432/vehicle_rental
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=vehicle_rental
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRY=7d
APP_URL=http://localhost:3000
```

### Step 4: Database Setup

1. **Create PostgreSQL Database:**
```sql
CREATE DATABASE vehicle_rental;
```

2. **Create Tables:** (Run these SQL commands)

```sql
-- Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vehicles Table
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_name VARCHAR(255) NOT NULL,
  type VARCHAR(100),
  registration_number VARCHAR(50) UNIQUE NOT NULL,
  daily_rent_price DECIMAL(10, 2) NOT NULL,
  available VARCHAR(50) DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  vehicle_id INTEGER REFERENCES vehicles(id) ON DELETE CASCADE,
  rent_start_date DATE NOT NULL,
  rent_end_date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  total_price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_vehicle_id ON bookings(vehicle_id);
```

---

## Environment Variables

| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `PORT` | number | Yes | Server port (default: 3000) |
| `NODE_ENV` | string | No | Environment (development/production) |
| `DATABASE_URL` | string | Yes | Full PostgreSQL connection string |
| `DB_HOST` | string | Yes | Database host |
| `DB_PORT` | number | Yes | Database port (usually 5432) |
| `DB_USER` | string | Yes | Database username |
| `DB_PASSWORD` | string | Yes | Database password |
| `DB_NAME` | string | Yes | Database name |
| `JWT_SECRET` | string | Yes | Secret key for JWT signing |
| `JWT_EXPIRY` | string | No | Token expiry time (default: 7d) |
| `APP_URL` | string | No | Application base URL |

---

## Running the Application

### Development Mode
```bash
npm run dev
```
- Runs with hot-reload using tsx watch
- Server runs on `http://localhost:3000`
- Watches for file changes automatically

### Production Build
```bash
npm run build
```
- Compiles TypeScript to JavaScript
- Output in `dist/` directory

### Run Production Build
```bash
npm start
```
- Runs the compiled JavaScript
- Use this after `npm run build`

### View TypeScript Configuration
See `tsconfig.json` for:
- Target ES version (ES2020)
- Module system (commonjs)
- Strict type checking enabled
- Source maps for debugging

---

## Environment Variables

## Full API Endpoints

Below is a complete list of ALL endpoints organized by module with detailed request/response examples based on actual implementation.

### Authentication & Authorization

Protected routes require the following header:
```
Authorization: Bearer <jwt_token>
```

**Response Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## 📡 Complete API Reference

### Auth Module (`src/modules/auth`)

#### 1. Sign Up / Register User
**Endpoint:** `POST /api/auth/signup`  
**Authentication:** None  
**Role Required:** None

```http
POST /api/auth/signup
Content-Type: application/json

Request Body:
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "securepassword123"
}

Response (201 Created):
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "password_hash": "$2a$10$...",
    "role": "customer",
    "created_at": "2025-01-19T12:00:00Z",
    "updated_at": "2025-01-19T12:00:00Z"
  }
}

Error Response (500):
{
  "success": false,
  "message": "Email already exists" | "Database error"
}
```

---

#### 2. Login / Sign In
**Endpoint:** `POST /api/auth/signin`  
**Authentication:** None  
**Role Required:** None

```http
POST /api/auth/signin
Content-Type: application/json

Request Body:
{
  "email": "alice@example.com",
  "password": "securepassword123"
}

Response (200 OK):
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhbGljZUBleGFtcGxlLmNvbSIsInJvbGUiOiJjdXN0b21lciIsImlhdCI6MTcwMzA1MDAwMH0.abc123...",
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "customer"
  },
  "message": "login successfully"
}

Error Response (500):
{
  "success": false,
  "message": "Invalid email or password" | "User not found"
}
```

---

### User Module (`src/modules/user`)

#### 3. Get All Users (Admin Only)
**Endpoint:** `GET /api/users`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`

```http
GET /api/users
Authorization: Bearer <admin_token>

Response (200 OK):
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "password_hash": "$2a$10$...",
      "role": "customer",
      "created_at": "2025-01-19T12:00:00Z",
      "updated_at": "2025-01-19T12:00:00Z"
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "email": "bob@example.com",
      "password_hash": "$2a$10$...",
      "role": "admin",
      "created_at": "2025-01-18T10:00:00Z",
      "updated_at": "2025-01-18T10:00:00Z"
    }
  ]
}

Error Responses:
{
  "success": false,
  "message": "Unauthorized" | "Database error"
}
```

---

#### 4. Update User (Admin Only)
**Endpoint:** `PUT /api/users/:userId`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`  
**URL Parameters:**
- `userId` (number) - User ID to update

```http
PUT /api/users/1
Content-Type: application/json
Authorization: Bearer <admin_token>

Request Body:
{
  "name": "Alice Smith",
  "email": "alice.smith@example.com",
  "phone": "+1234567890",
  "role": "admin"
}

Response (200 OK):
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": 1,
    "name": "Alice Smith",
    "email": "alice.smith@example.com",
    "phone": "+1234567890",
    "role": "admin",
    "created_at": "2025-01-19T12:00:00Z",
    "updated_at": "2025-01-19T14:30:00Z"
  }
}

Error Responses:
{
  "success": false,
  "message": "User not found" | "Database error"
}
```

---

#### 5. Delete User (Admin Only)
**Endpoint:** `DELETE /api/users/:userId`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`  
**URL Parameters:**
- `userId` (number) - User ID to delete

```http
DELETE /api/users/1
Authorization: Bearer <admin_token>

Response (200 OK):
{
  "success": true,
  "message": "User deleted successfully",
  "data": {
    "id": 1,
    "name": "Alice Smith",
    "email": "alice.smith@example.com",
    "role": "admin"
  }
}

Error Responses:
{
  "success": false,
  "message": "User not found" | "Database error"
}
```

---

### Vehicles Module (`src/modules/vehicles`)

#### 6. Create Vehicle (Admin Only)
**Endpoint:** `POST /api/vehicles`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`

```http
POST /api/vehicles
Content-Type: application/json
Authorization: Bearer <admin_token>

Request Body:
{
  "vehicle_name": "Toyota Corolla 2024",
  "type": "sedan",
  "registration_number": "ABC-123",
  "daily_rent_price": 45.00,
  "availability_status": "available"
}

Response (201 Created):
{
  "success": true,
  "message": "Vehicle created successfully",
  "data": {
    "id": 1,
    "vehicle_name": "Toyota Corolla 2024",
    "type": "sedan",
    "registration_number": "ABC-123",
    "daily_rent_price": 45.00,
    "availability_status": "available",
    "created_at": "2025-01-19T12:00:00Z",
    "updated_at": "2025-01-19T12:00:00Z"
  }
}

Error Response (500):
{
  "success": false,
  "message": "Registration number already exists" | "Database error"
}
```

---

#### 7. Get All Vehicles (Public)
**Endpoint:** `GET /api/vehicles`  
**Authentication:** Optional  
**Role Required:** None

```http
GET /api/vehicles

Response (200 OK):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "vehicle_name": "Toyota Corolla 2024",
      "type": "sedan",
      "registration_number": "ABC-123",
      "daily_rent_price": 45.00,
      "availability_status": "available",
      "created_at": "2025-01-19T12:00:00Z",
      "updated_at": "2025-01-19T12:00:00Z"
    },
    {
      "id": 2,
      "vehicle_name": "Honda Civic 2023",
      "type": "sedan",
      "registration_number": "XYZ-789",
      "daily_rent_price": 40.00,
      "availability_status": "available",
      "created_at": "2025-01-18T10:00:00Z",
      "updated_at": "2025-01-18T10:00:00Z"
    },
    {
      "id": 3,
      "vehicle_name": "Ford F-150 2024",
      "type": "truck",
      "registration_number": "TRK-001",
      "daily_rent_price": 65.00,
      "availability_status": "unavailable",
      "created_at": "2025-01-17T08:30:00Z",
      "updated_at": "2025-01-19T09:15:00Z"
    }
  ]
}

Error Response (500):
{
  "success": false,
  "message": "Database error"
}
```

---

#### 8. Get Single Vehicle (Public)
**Endpoint:** `GET /api/vehicles/:vehicleId`  
**Authentication:** Optional  
**Role Required:** None  
**URL Parameters:**
- `vehicleId` (number) - Vehicle ID to retrieve

```http
GET /api/vehicles/1

Response (200 OK):
{
  "success": true,
  "data": {
    "id": 1,
    "vehicle_name": "Toyota Corolla 2024",
    "type": "sedan",
    "registration_number": "ABC-123",
    "daily_rent_price": 45.00,
    "availability_status": "available",
    "created_at": "2025-01-19T12:00:00Z",
    "updated_at": "2025-01-19T12:00:00Z"
  }
}

Error Response (404):
{
  "success": false,
  "message": "Vehicle not found"
}
```

---

#### 9. Update Vehicle (Admin Only)
**Endpoint:** `PUT /api/vehicles/:vehicleId`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`  
**URL Parameters:**
- `vehicleId` (number) - Vehicle ID to update

```http
PUT /api/vehicles/1
Content-Type: application/json
Authorization: Bearer <admin_token>

Request Body:
{
  "vehicle_name": "Toyota Corolla 2024 Updated",
  "type": "sedan",
  "daily_rent_price": 50.00,
  "availability_status": "unavailable"
}

Response (200 OK):
{
  "success": true,
  "message": "Vehicle updated successfully",
  "data": {
    "id": 1,
    "vehicle_name": "Toyota Corolla 2024 Updated",
    "type": "sedan",
    "registration_number": "ABC-123",
    "daily_rent_price": 50.00,
    "availability_status": "unavailable",
    "created_at": "2025-01-19T12:00:00Z",
    "updated_at": "2025-01-19T14:45:00Z"
  }
}

Error Responses:
{
  "success": false,
  "message": "Vehicle not found" | "Database error"
}
```

---

#### 10. Delete Vehicle (Admin Only)
**Endpoint:** `DELETE /api/vehicles/:vehicleId`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`  
**URL Parameters:**
- `vehicleId` (number) - Vehicle ID to delete

```http
DELETE /api/vehicles/1
Authorization: Bearer <admin_token>

Response (200 OK):
{
  "success": true,
  "message": "Vehicle deleted successfully",
  "data": {
    "id": 1,
    "vehicle_name": "Toyota Corolla 2024",
    "type": "sedan",
    "registration_number": "ABC-123",
    "daily_rent_price": 45.00,
    "availability_status": "available"
  }
}

Error Responses:
{
  "success": false,
  "message": "Cannot delete vehicle with active bookings" | "Vehicle not found" | "Database error"
}
```

---

### Bookings Module (`src/modules/bookings`)

#### 11. Create Booking
**Endpoint:** `POST /api/bookings`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`, `customer`

```http
POST /api/bookings
Content-Type: application/json
Authorization: Bearer <user_token>

Request Body:
{
  "vehicle_id": 1,
  "rent_start_date": "2025-12-20",
  "rent_end_date": "2025-12-25"
}

Response (201 Created):
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "vehicle_id": 1,
    "rent_start_date": "2025-12-20",
    "rent_end_date": "2025-12-25",
    "status": "pending",
    "total_price": 225.00,
    "created_at": "2025-01-19T15:00:00Z",
    "updated_at": "2025-01-19T15:00:00Z"
  }
}

Error Response (400):
{
  "success": false,
  "message": "Vehicle not available for selected dates" | "Invalid date range" | "Database error"
}
```

---

#### 12. Get Bookings (Role-Based)
**Endpoint:** `GET /api/bookings`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`, `customer`  
**Behavior:**
- **Admin:** Returns all bookings
- **Customer:** Returns only their own bookings

```http
GET /api/bookings
Authorization: Bearer <user_token>

Response (200 OK - Admin sees all):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "vehicle_id": 1,
      "rent_start_date": "2025-12-20",
      "rent_end_date": "2025-12-25",
      "status": "pending",
      "total_price": 225.00,
      "created_at": "2025-01-19T15:00:00Z",
      "updated_at": "2025-01-19T15:00:00Z"
    },
    {
      "id": 2,
      "user_id": 2,
      "vehicle_id": 2,
      "rent_start_date": "2025-12-22",
      "rent_end_date": "2025-12-27",
      "status": "confirmed",
      "total_price": 200.00,
      "created_at": "2025-01-18T10:30:00Z",
      "updated_at": "2025-01-19T09:00:00Z"
    }
  ]
}

Response (200 OK - Customer sees only their bookings):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "vehicle_id": 1,
      "rent_start_date": "2025-12-20",
      "rent_end_date": "2025-12-25",
      "status": "pending",
      "total_price": 225.00,
      "created_at": "2025-01-19T15:00:00Z",
      "updated_at": "2025-01-19T15:00:00Z"
    }
  ]
}

Error Response (500):
{
  "success": false,
  "message": "Database error"
}
```

---

#### 13. Update Booking
**Endpoint:** `PUT /api/bookings/:bookingId`  
**Authentication:** Required (JWT Token)  
**Role Required:** `admin`, `customer`  
**URL Parameters:**
- `bookingId` (number) - Booking ID to update

```http
PUT /api/bookings/1
Content-Type: application/json
Authorization: Bearer <user_token>

Request Body:
{
  "action": "cancel"
}

Response (200 OK):
{
  "success": true,
  "message": "Booking updated successfully",
  "data": {
    "id": 1,
    "user_id": 1,
    "vehicle_id": 1,
    "rent_start_date": "2025-12-20",
    "rent_end_date": "2025-12-25",
    "status": "cancelled",
    "total_price": 225.00,
    "created_at": "2025-01-19T15:00:00Z",
    "updated_at": "2025-01-19T16:00:00Z"
  }
}

Error Response (400):
{
  "success": false,
  "message": "Cannot cancel this booking" | "Invalid action"
}
```

---

## 📊 API Endpoints Summary Table

| # | Method | Endpoint | Auth | Role | Description |
|---|--------|----------|------|------|-------------|
| 1 | POST | `/api/auth/signup` | ❌ | - | Register new user |
| 2 | POST | `/api/auth/signin` | ❌ | - | Login user |
| 3 | GET | `/api/users` | ✅ | admin | Get all users |
| 4 | PUT | `/api/users/:userId` | ✅ | admin | Update user details |
| 5 | DELETE | `/api/users/:userId` | ✅ | admin | Delete user account |
| 6 | POST | `/api/vehicles` | ✅ | admin | Create new vehicle |
| 7 | GET | `/api/vehicles` | ❌ | - | List all vehicles |
| 8 | GET | `/api/vehicles/:vehicleId` | ❌ | - | Get vehicle details |
| 9 | PUT | `/api/vehicles/:vehicleId` | ✅ | admin | Update vehicle info |
| 10 | DELETE | `/api/vehicles/:vehicleId` | ✅ | admin | Delete vehicle |
| 11 | POST | `/api/bookings` | ✅ | admin, customer | Create booking |
| 12 | GET | `/api/bookings` | ✅ | admin, customer | List bookings |
| 13 | PUT | `/api/bookings/:bookingId` | ✅ | admin, customer | Update booking status |

**Legend:** ✅ = Required | ❌ = Not Required

---

## Database Schema

### PostgreSQL Database Structure

#### Users Table
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | SERIAL | PRIMARY KEY | Auto-increment |
| name | VARCHAR(255) | NOT NULL | User full name |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Email address |
| password_hash | VARCHAR(255) | NOT NULL | Bcryptjs hashed |
| role | VARCHAR(50) | DEFAULT 'user' | 'user' or 'admin' |
| created_at | TIMESTAMP | DEFAULT NOW() | Account creation time |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update time |

**Sample Document:**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password_hash": "$2a$10$abcdefghijklmnopqrstuvwxyz...",
  "role": "user",
  "created_at": "2025-12-01T12:00:00Z",
  "updated_at": "2025-12-01T12:00:00Z"
}
```

#### Vehicles Table
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | SERIAL | PRIMARY KEY | Auto-increment |
| vehicle_name | VARCHAR(255) | NOT NULL | Vehicle display name |
| type | VARCHAR(100) | - | Car type (sedan, SUV, etc.) |
| registration_number | VARCHAR(50) | UNIQUE, NOT NULL | License plate |
| daily_rent_price | DECIMAL(10, 2) | NOT NULL | Price per day |
| available | VARCHAR(50) | DEFAULT 'available' | 'available' or 'unavailable' |
| created_at | TIMESTAMP | DEFAULT NOW() | Record creation time |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update time |

**Sample Document:**
```json
{
  "id": 1,
  "vehicle_name": "Toyota Corolla",
  "type": "sedan",
  "registration_number": "ABC-123",
  "daily_rent_price": 45.00,
  "available": "available",
  "created_at": "2025-12-01T12:00:00Z",
  "updated_at": "2025-12-01T12:00:00Z"
}
```

#### Bookings Table
| Field | Type | Constraints | Notes |
|-------|------|-------------|-------|
| id | SERIAL | PRIMARY KEY | Auto-increment |
| user_id | INTEGER | FK → users.id | User who made booking |
| vehicle_id | INTEGER | FK → vehicles.id | Vehicle being booked |
| rent_start_date | DATE | NOT NULL | Rental start date |
| rent_end_date | DATE | NOT NULL | Rental end date |
| status | VARCHAR(50) | DEFAULT 'pending' | pending, confirmed, completed, cancelled |
| total_price | DECIMAL(10, 2) | - | Calculated total rental price |
| created_at | TIMESTAMP | DEFAULT NOW() | Booking creation time |
| updated_at | TIMESTAMP | DEFAULT NOW() | Last update time |

**Sample Document:**
```json
{
  "id": 1,
  "user_id": 1,
  "vehicle_id": 1,
  "rent_start_date": "2025-12-20",
  "rent_end_date": "2025-12-25",
  "status": "confirmed",
  "total_price": 225.00,
  "created_at": "2025-12-01T12:00:00Z",
  "updated_at": "2025-12-01T12:00:00Z"
}
```

### Database Indexes

```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_vehicle_id ON bookings(vehicle_id);
```

These indexes improve query performance for frequently accessed columns.

---

## Authentication & Authorization

### JWT (JSON Web Tokens)

The application uses JWT for stateless authentication:

1. **User logs in** → Server generates JWT with user data
2. **Client stores JWT** → In localStorage or secure cookie
3. **Client sends JWT** → In `Authorization: Bearer <token>` header
4. **Server verifies JWT** → Using `JWT_SECRET` from environment
5. **Request is processed** → If signature is valid

### Token Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpZCI6MSwibmFtZSI6IkFsaWNlIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3MzMwMDAwMDB9.
abcdefghijklmnopqrstuvwxyz...
```

Parts:
- **Header** - Algorithm and token type
- **Payload** - User data and claims
- **Signature** - HMAC hash for verification

### Role-Based Access Control (RBAC)

**User Roles:**
- `user` - Regular customer, can manage own bookings
- `admin` - Full system access, can manage vehicles and users

**Protected Routes:**
| Endpoint | Required Role | Action |
|----------|---------------|--------|
| `POST /api/vehicles` | admin | Create vehicle |
| `PUT /api/vehicles/:id` | admin | Update vehicle |
| `DELETE /api/vehicles/:id` | admin | Delete vehicle |
| `DELETE /api/users/:id` | admin | Delete user |
| `GET /api/bookings` | user | List own bookings |
| `POST /api/bookings` | user | Create booking |

### Password Security
- Passwords are hashed using **bcryptjs** (rounds: 10)
- Original passwords are never stored
- Password comparison is done using bcryptjs.compare()

---

## Middleware

### Authentication Middleware (`src/middleware/auth.ts`)

Verifies JWT tokens and attaches user information to requests:

```typescript
// Usage in routes
router.get('/profile', authMiddleware, userController.getProfile);

// After middleware executes:
// req.user = { id, name, email, role }
// req.user.id can be accessed in controllers
```

**Behavior:**
- Checks `Authorization` header
- Extracts and verifies JWT signature
- Adds user object to request
- Returns 401 if token is invalid/missing

### Logger Middleware (`src/middleware/logger.ts`)

Logs all incoming HTTP requests:

```
[2025-12-01 12:30:45] GET /api/vehicles - 200 - 45ms
[2025-12-01 12:30:46] POST /api/auth/signin - 200 - 120ms
[2025-12-01 12:30:47] DELETE /api/bookings/1 - 401 - 10ms
```

**Information Logged:**
- Timestamp
- HTTP Method
- Request Path
- Status Code
- Response Time (ms)

---

## Development Workflow

### Local Development
```bash
# Start development server with hot-reload
npm run dev
```
- Runs on http://localhost:3000
- Automatically reloads on file changes
- Keeps database connection persistent

### Testing API Endpoints

**Using cURL:**
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'

# Login
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# List vehicles
curl http://localhost:3000/api/vehicles
```

**Using Postman:**
1. Import the provided Postman collection (if available)
2. Set `{{baseUrl}}` to `http://localhost:3000`
3. Use `{{token}}` from login response in Authorization headers

### Building for Production
```bash
npm run build
```
- Compiles TypeScript to JavaScript
- Output placed in `dist/` directory
- Ready for deployment

### Deployment (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Vercel automatically deploys on push

See `vercel.json` for deployment configuration.

---

## Contributing

### Getting Started
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Create a Pull Request

### Code Style
- Use TypeScript for type safety
- Follow Express best practices
- Keep functions modular and testable
- Add comments for complex logic

### Reporting Issues
- Check existing issues before creating new ones
- Provide detailed reproduction steps
- Include error messages and logs

---

## Future Enhancements

Potential features to add:
- [ ] Unit and integration tests with Jest
- [ ] API documentation with Swagger/OpenAPI
- [ ] Email notifications for bookings
- [ ] Payment integration (Stripe/PayPal)
- [ ] Advanced search and filtering
- [ ] User reviews and ratings
- [ ] Booking cancellation with refunds
- [ ] Vehicle location tracking
- [ ] SMS notifications
- [ ] Mobile app integration

---

## Author & Links

**Developer:** Alamin  
**Repository:** https://github.com/alamin-87/L2B6-assignment-2  
**Live Demo:** https://vehicle-rental-system-eta.vercel.app/

### Connect With Me
- **Personal Portfolio:** https://personalportfolioalamin.netlify.app/
- **LinkedIn:** https://www.linkedin.com/in/alamin87/
- **GitHub:** https://github.com/alamin-87

---

## License

This project is licensed under the ISC License.

---

**Last Updated:** January 2025