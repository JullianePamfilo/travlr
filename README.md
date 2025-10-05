# CS 465 Module Five – Travlr Getaways (MongoDB + Mongoose + REST API)

This version satisfies the Module Five rubric:  
- **Separation of Concerns**: I refactored my Travlr project to move all API logic into the `app_api` directory, ensuring a clean structure and maintainable full stack design.  
- **Database Access**: `app_api/models/db.js` manages the MongoDB connection with error handling and graceful shutdown.  
- **MVC and REST API**: `app_api/controllers/trips.js` handles API logic for returning all trips or a single trip by code, while `app_api/routes/index.js` maps endpoints under `/api`.  
- **Populate Database**: `data/trips.json` provides the seed data, and I used `npm run seed` to populate my database.  
- **Testing**: I verified my API endpoints using both the browser and Postman, confirming that routes return valid JSON, correct status codes, and proper error handling.

## Quick Start
```bash
cd travlr
cp .env.example .env          
npm install
npm run seed                    # loads data/trips.json
npm run dev                     # starts API on http://localhost:3000
```

## Test Endpoints
- Health: `GET http://localhost:3000/api/health`
- All trips: `GET http://localhost:3000/api/trips`
- Single trip by code: `GET http://localhost:3000/api/trips/TOKYO6`

## Verify in MongoDB (mongosh)
```bash
mongosh
use travlr
db.trips.countDocuments()
db.trips.findOne({}, { code: 1, name: 1, resort: 1 })
```

## Summary
In this module, I confirmed that my API successfully connects to MongoDB and retrieves data through RESTful routes. I tested all endpoints and verified both success and error responses. This structure now supports a true full stack design, allowing Angular and other clients to consume the Travlr Getaways API cleanly and efficiently.
