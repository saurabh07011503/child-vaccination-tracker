# Child Vaccination Tracker - Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Edit the `.env` file and add your MongoDB Atlas connection string:
```
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret_key
PORT=5000
```

### 3. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

---

## API Endpoints

### Parent Authentication

#### 1. Register Parent
- **URL:** `POST /api/auth/parent/signup`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "address": "123 Main St, City"
}
```
- **Response:**
```json
{
  "success": true,
  "message": "Parent registered successfully",
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "address": "123 Main St, City",
      "userType": "parent"
    }
  }
}
```

#### 2. Login Parent
- **URL:** `POST /api/auth/parent/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### 3. Get Parent Profile
- **URL:** `GET /api/auth/parent/profile`
- **Headers:** `Authorization: Bearer {token}`

---

### Hospital Authentication

#### 1. Register Hospital
- **URL:** `POST /api/auth/hospital/signup`
- **Body:**
```json
{
  "name": "City Hospital",
  "email": "hospital@example.com",
  "phone": "9876543210",
  "password": "password123",
  "registrationNumber": "HOSP12345",
  "address": {
    "street": "Hospital Road",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  }
}
```

#### 2. Login Hospital
- **URL:** `POST /api/auth/hospital/login`
- **Body:**
```json
{
  "email": "hospital@example.com",
  "password": "password123"
}
```

#### 3. Get Hospital Profile
- **URL:** `GET /api/auth/hospital/profile`
- **Headers:** `Authorization: Bearer {token}`

---

## Project Structure

```
server/
├── controllers/          # Request handlers
│   ├── parentAuthController.js
│   └── hospitalAuthController.js
├── models/              # Database schemas
│   ├── Parent.js
│   └── Hospital.js
├── routes/              # API routes
│   ├── parentAuth.js
│   └── hospitalAuth.js
├── middleware/          # Custom middleware
│   └── auth.js
├── .env                 # Environment variables
├── .gitignore
├── package.json
├── server.js            # Entry point
└── README.md
```

---

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

---

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes with middleware
- Input validation
- User type authorization
- Account status checking
