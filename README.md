# CS 465 Module Six – Travlr Getaways (Angular Admin SPA + MongoDB + REST API)

This final version completes the full stack Travlr Getaways web application, satisfying all Module Six rubric criteria. The project now includes a fully functional Angular single-page admin application (SPA) that connects to the Express/MongoDB API, providing complete CRUD functionality for managing trips.

---

## 🧩 Full Stack Architecture Overview

### Backend (Node.js + Express + MongoDB + Mongoose)
- `app_api/models/db.js` manages the MongoDB connection with proper error handling and graceful shutdown.  
- `app_api/models/trips.js` defines the Mongoose schema for trip data, including validation and indexing.  
- `app_api/controllers/trips.js` handles API logic for listing, reading, creating, updating, and deleting trips.  
- `app_api/routes/index.js` maps REST endpoints under `/api`, following MVC conventions.

### Frontend (Angular + TypeScript + Bootstrap)
- Located in `/admin`, this Angular SPA provides a dynamic, responsive admin dashboard.  
- Components:
  - `trip-list` displays all trips using reusable Bootstrap cards.  
  - `trip-card` shows individual trip details with Edit/Delete actions.  
  - `trip-edit` provides a reactive form for adding or updating trips.  
- `trip.service.ts` handles all HTTP requests (GET, POST, PUT, DELETE) to the backend API.  
- Integrated Bootstrap 5 for clean UI and modern layout.

---

## 🚀 Quick Start

### Backend (Express + MongoDB)
```bash
cd travlr
npm install
npm run seed                    # Loads trips.json into MongoDB
npm run dev                     # Starts API server at http://localhost:3000

cd admin
npm install
npm start                       # Starts Angular app on http://localhost:4200


🧪 Test API Endpoints
Method	Endpoint	Description
GET	http://localhost:3000/api/trips	Retrieve all trips
GET	http://localhost:3000/api/trips/:tripid	Retrieve one trip
POST	http://localhost:3000/api/trips	Add a new trip
PUT	http://localhost:3000/api/trips/:tripid	Update an existing trip
DELETE	http://localhost:3000/api/trips/:tripid	Delete a trip

Test using Postman or the Angular Admin SPA.

🧠 Functional Highlights

Dynamic Admin Dashboard: Manage trips directly from the Angular frontend.

Real-Time CRUD: Adding, editing, or deleting trips updates both the API and MongoDB instantly.

Responsive UI: Built with Bootstrap for mobile-friendly design.

Clean Separation of Concerns: Angular frontend, Express backend, and MongoDB database are logically separated and easily maintainable.

✅ Module Six Rubric Verification

Criterion	Evidence
Angular Structure	Trip list, edit, and card components implemented.
Requests to API Server	Trip data service handles all CRUD operations.
REST Methods	Full API supports GET, POST, PUT, DELETE.
Functional Testing	Verified in Angular browser and Postman.
End User Testing	Admin SPA displays, edits, and saves data correctly.

🧾 Summary

In this final milestone, I fully integrated the Angular SPA with the Node/Express backend and MongoDB database. The Travlr Getaways Admin application now allows authenticated users to manage travel data through an elegant, dynamic, and data-driven web interface—demonstrating a complete and well-structured full stack implementation.