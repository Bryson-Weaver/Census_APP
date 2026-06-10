# Census Application (MEAN Stack)

A full CRUD Census application built with **MongoDB, Express, Angular, and Node.js**.

## Requirements Met

| Operation | Fields |
|-----------|--------|
| **List (Read)** | Year, Census Taker's Name, Number of People in Household, Household State, Household City (in that order) |
| **Add (Create)** | Number of People, Address (Street, City, State, Zip), Year, Census Taker's Name |
| **Update** | Same fields as Add |
| **Delete** | Remove record by id |

---

## Application Flow

```
┌─────────────────────┐     HTTP (REST)      ┌─────────────────────┐     Mongoose      ┌──────────┐
│  Angular Frontend   │  ─────────────────►  │  Express Backend    │  ──────────────►  │ MongoDB  │
│  (port 4200)        │  ◄─────────────────  │  (port 8080)        │  ◄──────────────  │ censusdb │
└─────────────────────┘     JSON response    └─────────────────────┘                   └──────────┘
```

### 1. Startup

1. **MongoDB** must be running locally on `mongodb://127.0.0.1:27017`.
2. **Backend** (`backend/server.js`) connects to the `censusdb` database and listens on port **8080**.
3. **Frontend** (`ng serve`) runs on port **4200** and proxies `/api/*` requests to the backend.

### 2. User Navigation (Angular Routes)

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `CensusListComponent` | Display all records; Edit / Delete actions |
| `/add` | `CensusFormComponent` | Create a new record |
| `/edit/:id` | `CensusFormComponent` | Load and update an existing record |

### 3. CRUD Data Flow

#### READ (List)
1. `CensusListComponent.ngOnInit()` calls `CensusService.getCensusRecords()`.
2. Service sends `GET /api/census` to Express.
3. `census.js` route handler runs `Census.find()` and returns JSON array.
4. Component binds data to the HTML table in the required column order.

#### CREATE (Add)
1. User fills the form on `/add` and submits.
2. `CensusFormComponent.onSubmit()` calls `CensusService.createCensusRecord()`.
3. Service sends `POST /api/census` with the form JSON body.
4. Express creates a new Mongoose document and saves it to MongoDB.
5. Router navigates back to the list view.

#### UPDATE (Edit)
1. User clicks **Edit** on a list row → navigates to `/edit/:id`.
2. `CensusFormComponent` loads the record via `GET /api/census/:id`.
3. User modifies fields and submits.
4. Service sends `PUT /api/census/:id` with updated data.
5. Express runs `findByIdAndUpdate()` and returns the updated document.
6. Router navigates back to the list view.

#### DELETE
1. User clicks **Delete** and confirms.
2. `CensusListComponent.deleteRecord()` calls `CensusService.deleteCensusRecord()`.
3. Service sends `DELETE /api/census/:id`.
4. Express runs `findByIdAndDelete()`.
5. List reloads via `loadRecords()`.

---

## Project Structure

```
Census_APP/
├── backend/
│   ├── server.js                 # Express entry point, MongoDB connection
│   ├── app/
│   │   ├── models/census.js      # Mongoose schema (data shape)
│   │   └── routes/census.js      # REST API route handlers (CRUD)
│   └── package.json
└── frontend/
    ├── src/app/
    │   ├── app.module.ts         # Root module, routing, HttpClient
    │   ├── services/census.service.ts   # HTTP client for all API calls
    │   ├── models/census.model.ts       # TypeScript interfaces
    │   ├── census-list/          # List + Delete UI
    │   └── census-form/          # Add + Update form UI
    ├── proxy.conf.json           # Dev proxy: /api → localhost:8080
    └── package.json
```

---

## Setup & Run

### Prerequisites
- Node.js (v18+)
- MongoDB running locally
- VS Code (recommended)

### 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Start MongoDB

Ensure MongoDB is running (e.g. `mongod` or MongoDB as a service).

### 3. Start the backend API

```bash
cd backend
npm start
```

You should see: `Census API server listening on http://localhost:8080`

### 4. Start the Angular frontend

In a second terminal:

```bash
cd frontend
npm start
```

Open **http://localhost:4200** in your browser.

---

## API Endpoints

| Method | Endpoint | Action |
|--------|----------|--------|
| GET | `/api/census` | List all records |
| GET | `/api/census/:id` | Get one record |
| POST | `/api/census` | Create record |
| PUT | `/api/census/:id` | Update record |
| DELETE | `/api/census/:id` | Delete record |
| GET | `/api/health` | Server health check |

### Sample POST body

```json
{
  "year": 2020,
  "censusTakerName": "Jane Smith",
  "numPeopleInHousehold": 4,
  "householdAddress": {
    "street": "123 Main St",
    "city": "Springfield",
    "state": "IL",
    "zipCode": "62701"
  }
}
```
