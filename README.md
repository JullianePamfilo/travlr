# Travlr Getaways – Full-Stack MEAN Application  
**Author:** Julliane Pamfilo  
**Course:** CS-465 – Full-Stack Development I  
**Institution:** Southern New Hampshire University  
**Date:** October 2025  

---

## 🧭 Overview  
This project is a full-stack travel booking web application that I developed for **Travlr Getaways**, a fictional travel agency.  
The system includes:  
- A **public customer-facing site** built with **Express.js** and **Handlebars (HBS)** for static travel content.  
- A secure **Angular single-page application (SPA)** for **administrators** to manage trip data dynamically.  
- A **MongoDB NoSQL database** that stores all trip information, connected through **Mongoose**.  

The app demonstrates my ability to design, build, and integrate all layers of a full-stack MEAN web application with security and API-based communication.

---

## 🧩 Project Structure  
travlr-mean/
│
├── app.js # Main Express server
├── .env # Environment variables (Mongo URI, JWT secret)
│
├── app_server/ # Public Express MVC site
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ └── views/
│
├── app_api/ # RESTful API
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ └── middleware/
│
├── admin/ # Angular SPA (Admin Interface)
│ ├── src/app/
│ ├── angular.json
│ └── proxy.conf.json
│
├── data/ # Seed JSON for MongoDB
├── package.json
└── README.md

yaml
Copy code

---

## ⚙️ Technologies Used
| Layer | Technology | Description |
|-------|-------------|--------------|
| Database | **MongoDB + Mongoose** | Stores trips and user accounts |
| Server | **Express.js + Node.js** | Handles routing and API endpoints |
| Front End | **Angular 17 (SPA)** | Secure admin interface with dynamic CRUD |
| Templates | **Handlebars (HBS)** | Renders public site views |
| Security | **JWT (JSON Web Token)** | Admin login and route protection |
| Tools | **Postman, Nodemon, Vite, Zone.js** | Testing and development utilities |

---

## 🚀 Setup Instructions (Local Development)

### 1️⃣ Clone and Open the Project
```bash
cd ~/Desktop
git clone https://github.com/JullianePamfilo/travlr-mean.git
cd travlr-mean
2️⃣ Install Dependencies
bash
Copy code
npm install
cd admin && npm install && cd ..
3️⃣ Configure Environment Variables
Create a .env file in the root directory:

bash
Copy code
MONGO_URI=mongodb://127.0.0.1:27017/travlr
JWT_SECRET=travlr_secret
PORT=3000
🌱 Seeding the Database
I created a script to populate the MongoDB collection with starter trip data.

Run this from the project root:

bash
Copy code
npm run seed
If you do not have MongoDB running locally, start it first:

bash
Copy code
brew services start mongodb-community
🖥️ Running the Applications
Run the Express + API Server
bash
Copy code
npm run dev
This launches the main backend on http://localhost:3000

Run the Angular Admin SPA
bash
Copy code
cd admin
ng serve --open --proxy-config proxy.conf.json
This launches the admin interface on http://localhost:4200

The proxy file automatically forwards /api calls to the backend server.

🔐 Authentication
To log in as an admin:

pgsql
Copy code
Email: admin@travlr.test  
Password: admin
After login, a JWT token is stored in localStorage and used for all future API requests.

🧠 Features Implemented
✅ View, Add, Edit, and Delete trips dynamically in Angular SPA
✅ Secure JWT authentication
✅ MongoDB integration for persistent trip storage
✅ RESTful API for all CRUD endpoints
✅ Express MVC public site rendering with HBS templates
✅ Clean UI and responsive layout using Angular routing
✅ Proxy configuration for secure cross-origin API calls

🧪 Testing the API
You can verify routes using curl or Postman:

Get all trips
bash
Copy code
curl http://localhost:3000/api/trips
Add a new trip (admin only)
bash
Copy code
curl -X POST http://localhost:3000/api/trips \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <YOUR_TOKEN>" \
-d '{"code":"B7777","name":"Santorini Serenity","length":6,"price":1499,"description":"Luxury island getaway","category":"Beaches"}'
🧰 Troubleshooting
If Angular shows ECONNREFUSED, ensure you’ve started the Express server with npm run dev.

If MongoDB fails to connect, verify the URI in your .env.

Delete .angular/cache and re-run ng serve if Zone.js errors appear.

🏁 Credits
Developed by Julliane Pamfilo
Certified Full-Stack Software Engineer | SNHU | 2025
This project demonstrates proficiency in database design, server-client integration, REST APIs, and front-end SPA development.