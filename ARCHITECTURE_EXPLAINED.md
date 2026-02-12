# 📚 Complete Architecture & How Everything Works

## 🎯 Overview

Your Contact Management application is a **MERN Stack** project:
- **M** = MongoDB (Database)
- **E** = Express (Backend Framework)
- **R** = React (Frontend Framework)
- **N** = Node.js (JavaScript Runtime)

---

## 📊 Complete Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React Frontend (localhost:3000)                         │   │
│  │  - Signup Form                                           │   │
│  │  - Login Form                                            │   │
│  │  - Contacts Dashboard                                    │   │
│  │  - Contact CRUD Operations                               │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                            ↓ HTTP (HTTPS)
                    JSON Data Exchange
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│               EXPRESS SERVER (localhost:5000)                    │
│  Port: 5000                                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Routes                                                  │   │
│  │  - POST /api/auth/signup                                 │   │
│  │  - POST /api/auth/login                                  │   │
│  │  - GET  /api/auth/me                                     │   │
│  │  - POST /api/contacts                                    │   │
│  │  - GET  /api/contacts                                    │   │
│  │  - PUT  /api/contacts/:id                                │   │
│  │  - DELETE /api/contacts/:id                              │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Middleware                                              │   │
│  │  - CORS (Cross-Origin Requests)                          │   │
│  │  - JSON Parser                                           │   │
│  │  - JWT Authentication                                    │   │
│  │  - Error Handler                                         │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Controllers                                             │   │
│  │  - authController (signup, login)                        │   │
│  │  - contactController (CRUD)                              │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                            ↓ Database Queries
                            ↓
┌──────────────────────────────────────────────────────────────────┐
│          MONGODB ATLAS (Cloud Database)                          │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Users Collection                                        │   │
│  │  {                                                       │   │
│  │    _id: ObjectId,                                        │   │
│  │    name: String,                                         │   │
│  │    email: String (unique),                               │   │
│  │    password: String (hashed),                            │   │
│  │    createdAt: Date                                       │   │
│  │  }                                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Contacts Collection                                     │   │
│  │  {                                                       │   │
│  │    _id: ObjectId,                                        │   │
│  │    userId: ObjectId (reference),                         │   │
│  │    name: String,                                         │   │
│  │    phoneNumber: String,                                  │   │
│  │    email: String,                                        │   │
│  │    image: String (filename),                             │   │
│  │    isDeleted: Boolean,                                   │   │
│  │    createdAt: Date                                       │   │
│  │  }                                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow (Signup & Login)

### Signup Process Step-by-Step

```
1. USER SUBMITS SIGNUP FORM
   ├─ Name: "John Doe"
   ├─ Email: "john@example.com"
   ├─ Password: "SecurePass123@"
   └─ Confirm Password: "SecurePass123@"

   ↓

2. FRONTEND VALIDATION (Formik + Yup)
   ├─ Check if name is 2-50 chars ✓
   ├─ Check if email is valid format ✓
   ├─ Check if password has:
   │  ├─ 8+ characters ✓
   │  ├─ One uppercase letter ✓
   │  ├─ One lowercase letter ✓
   │  ├─ One number ✓
   │  └─ One special character ✓
   └─ Check passwords match ✓

   ↓

3. SEND HTTP POST REQUEST
   POST http://localhost:5000/api/auth/signup
   {
     "name": "John Doe",
     "email": "john@example.com",
     "password": "SecurePass123@",
     "confirmPassword": "SecurePass123@"
   }

   ↓

4. BACKEND RECEIVES REQUEST (authController.signup)
   ├─ Validate all fields exist
   ├─ Check passwords match
   ├─ Check if email already registered
   ├─ If yes → Return error (400)
   └─ If no → Continue

   ↓

5. HASH PASSWORD (bcryptjs)
   ├─ Plain text: "SecurePass123@"
   ├─ Add salt rounds: 10
   └─ Hashed: "$2a$10$xL5kx9j..." (never plain text stored!)

   ↓

6. SAVE TO DATABASE (MongoDB)
   db.users.insertOne({
     name: "John Doe",
     email: "john@example.com",
     password: "$2a$10$xL5kx9j...", (HASHED)
     createdAt: 2026-02-12T10:30:00Z
   })

   ↓

7. GENERATE JWT TOKEN (JWT)
   ├─ Header: { alg: "HS256", typ: "JWT" }
   ├─ Payload: { id: "507f1f77bcf86cd...", iat: 1707645000 }
   ├─ Secret: "your-secret-key-change..."
   └─ Token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   
   ↓

8. RETURN RESPONSE TO FRONTEND
   {
     "success": true,
     "message": "User registered successfully",
     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": {
       "id": "507f1f77bcf86cd...",
       "name": "John Doe",
       "email": "john@example.com"
     }
   }

   ↓

9. FRONTEND STORES DATA (localStorage)
   ├─ Token saved: localStorage.setItem('token', '...')
   ├─ User saved: localStorage.setItem('user', {...})
   └─ Auth context updated with user data

   ↓

10. REDIRECT USER
    ├─ Show "Account created successfully!"
    ├─ Wait 2 seconds
    └─ Navigate to /contacts page
```

---

## 🔑 JWT (JSON Web Token) Explained

### What is JWT?

JWT is a secure way to authenticate users without storing sessions on the server.

```
JWT Format:  HEADER.PAYLOAD.SIGNATURE
             ↓       ↓       ↓
             ↓       ↓       └─ Signed with secret key
             ↓       └────── Contains user data
             └────── Algorithm info
```

### How JWT Authentication Works

```
1. User Logs In
   ├─ Correct credentials
   └─ Server generates JWT token

2. Token Sent to Frontend
   ├─ Stored in localStorage
   └─ Sent in every API request

3. Frontend Makes Protected Request
   GET /api/contacts
   Headers: {
     Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
   }

4. Backend Validates Token
   ├─ Extract token from header
   ├─ Verify signature with secret key
   ├─ Check expiration (7 days)
   └─ If valid → Process request
      If invalid → Return 401 Unauthorized

5. Request Processed
   ├─ Get user ID from token
   ├─ Fetch data for this user only
   └─ Return response
```

---

## 🏗️ Project Structure Explanation

### Backend Folder Structure

```
backend/
├── config/
│   └── database.js
│       ├─ Connects to MongoDB
│       ├─ Uses MONGODB_URL from .env
│       └─ Returns connection object
│
├── models/
│   ├── User.js
│   │   ├─ Defines user schema
│   │   ├─ name, email, password fields
│   │   └─ Password hashing middleware
│   │
│   └── Contact.js
│       ├─ Defines contact schema
│       ├─ userId reference to User
│       ├─ isDeleted for soft delete
│       └─ name, phoneNumber, email, image
│
├── controllers/
│   ├── authController.js
│   │   ├─ signup(req, res)
│   │   ├─ login(req, res)
│   │   └─ getCurrentUser(req, res)
│   │
│   └── contactController.js
│       ├─ createContact(req, res)
│       ├─ getAllContacts(req, res)
│       ├─ getContact(req, res)
│       ├─ updateContact(req, res)
│       ├─ deleteContact(req, res)
│       └─ permanentlyDeleteContact(req, res)
│
├── middleware/
│   ├── auth.js
│   │   └─ protect(req, res, next)
│   │      ├─ Extract JWT from header
│   │      ├─ Verify token with secret
│   │      ├─ If valid → Set req.userId
│   │      └─ If invalid → Return 401
│   │
│   └── errorHandler.js
│       ├─ Catches all errors
│       ├─ Formats error responses
│       └─ Logs errors
│
├── routes/
│   ├── authRoutes.js
│   │   ├─ POST /auth/signup → authController.signup
│   │   ├─ POST /auth/login → authController.login
│   │   └─ GET /auth/me → protect, authController.getCurrentUser
│   │
│   └── contactRoutes.js
│       ├─ All protected with middleware
│       ├─ POST /contacts → createContact
│       ├─ GET /contacts → getAllContacts
│       ├─ GET /contacts/:id → getContact
│       ├─ PUT /contacts/:id → updateContact
│       ├─ DELETE /contacts/:id → deleteContact
│       └─ DELETE /contacts/:id/permanent → permanentlyDeleteContact
│
├── utils/
│   ├── tokenUtils.js
│   │   └─ generateToken(id)
│   │      ├─ Creates JWT
│   │      ├─ Uses JWT_SECRET from .env
│   │      └─ Sets expiry to JWT_EXPIRE
│   │
│   └── upload.js
│       ├─ Multer configuration
│       ├─ File destination: uploads/
│       ├─ Allowed types: jpeg, jpg, png, gif
│       └─ Max size: 10MB
│
├── uploads/
│   └─ Stores uploaded contact images
│
├── .env
│   ├─ PORT=5000
│   ├─ MONGODB_URL=mongodb+srv://...
│   ├─ JWT_SECRET=...
│   ├─ JWT_EXPIRE=7d
│   └─ NODE_ENV=development
│
└── server.js
    ├─ Load .env variables
    ├─ Connect to database
    ├─ Create Express app
    ├─ Setup middleware (CORS, JSON parser)
    ├─ Register routes
    ├─ Listen on port 5000
    └─ Log "Server running on port 5000"
```

### Frontend Folder Structure

```
frontend/
├── public/
│   └── index.html
│       └─ Single HTML entry point for React
│
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   │   └─ Navigation bar with logout
│   │   │
│   │   ├── ContactList.js
│   │   │   ├─ Display contacts in grid
│   │   │   ├─ Edit button for each contact
│   │   │   └─ Delete button for each contact
│   │   │
│   │   └── ContactForm.js
│   │       ├─ Formik form for add/edit contact
│   │       ├─ Fields: name, phone, email, image
│   │       ├─ Image preview
│   │       └─ Submit/Cancel buttons
│   │
│   ├── pages/
│   │   ├── Login.js
│   │   │   ├─ Login form
│   │   │   ├─ Email and password fields
│   │   │   ├─ Link to signup
│   │   │   └─ Calls useAuth().login()
│   │   │
│   │   ├── Signup.js
│   │   │   ├─ Signup form
│   │   │   ├─ Name, email, password fields
│   │   │   ├─ Formik + Yup validation
│   │   │   ├─ Calls useAuth().signup()
│   │   │   └─ Redirects to /contacts on success
│   │   │
│   │   └── Contacts.js
│   │       ├─ Protected route (requires auth)
│   │       ├─ Displays navbar
│   │       ├─ Lists all contacts
│   │       ├─ Add/Edit/Delete contacts
│   │       └─ Manages contact state
│   │
│   ├── context/
│   │   └── AuthContext.js
│   │       ├─ Global auth state
│   │       ├─ signup function
│   │       ├─ login function
│   │       ├─ logout function
│   │       ├─ user object
│   │       ├─ isAuthenticated flag
│   │       └─ Provides useAuth() hook
│   │
│   ├── services/
│   │   ├── api.js
│   │   │   ├─ Axios instance
│   │   │   ├─ Base URL set to backend
│   │   │   ├─ Request interceptor adds JWT token
│   │   │   └─ Response interceptor handles 401
│   │   │
│   │   └── authService.js
│   │       ├─ signup(name, email, password)
│   │       ├─ login(email, password)
│   │       ├─ createContact(formData)
│   │       ├─ getAllContacts()
│   │       ├─ updateContact(id, formData)
│   │       ├─ deleteContact(id)
│   │       └─ All use axios instance
│   │
│   ├── utils/
│   │   └── validationSchemas.js
│   │       ├─ signupValidationSchema (Yup)
│   │       │  ├─ name: 2-50 chars
│   │       │  ├─ email: valid format
│   │       │  ├─ password: 8+, uppercase, lowercase, number, special
│   │       │  └─ confirmPassword: matches password
│   │       │
│   │       ├─ loginValidationSchema (Yup)
│   │       │  ├─ email: valid format
│   │       │  └─ password: required
│   │       │
│   │       └─ contactValidationSchema (Yup)
│   │          ├─ name: 2-50 chars
│   │          ├─ phoneNumber: 10+ digits
│   │          └─ email: valid format
│   │
│   ├── styles/
│   │   └── global.css
│   │       ├─ Global styles
│   │       ├─ Color variables
│   │       ├─ Responsive design
│   │       └─ Button, form, alert styles
│   │
│   ├── App.js
│   │   ├─ BrowserRouter setup
│   │   ├─ AuthProvider wraps app
│   │   ├─ Route definitions:
│   │   │  ├─ /login → Login page
│   │   │  ├─ /signup → Signup page
│   │   │  └─ /contacts → Protected Contacts
│   │   ├─ ProtectedRoute component
│   │   └─ React Router v7 future flag
│   │
│   └── index.js
│       ├─ React DOM render
│       └─ App component entry point
│
├── .env
│   └─ REACT_APP_API_BASE_URL=http://localhost:5000/api
│
└── package.json
    └─ Dependencies: react, react-router, axios, formik, yup
```

---

## 🔄 How a Signup Request Works (Step-by-Step)

### Timeline: Complete Signup Flow

```
User Types Form Data
│
└──> [FRONTEND: Signup.js]
     ├─ Formik validates with Yup schema
     ├─ All fields must be valid
     ├─ Password needs uppercase, lowercase, number, special char
     │
     └──> [FRONTEND: handleSignup function]
          ├─ Clears previous errors
          ├─ Calls AuthContext.signup()
          │
          └──> [FRONTEND: AuthContext.js]
               ├─ Calls authService.signup()
               │
               └──> [FRONTEND: authService.js]
                    ├─ Creates axios POST request
                    ├─ URL: http://localhost:5000/api/auth/signup
                    ├─ Body: { name, email, password, confirmPassword }
                    │
                    └──> [NETWORK: Internet]
                         └──> [BACKEND: server.js]
                              ├─ Receives POST request
                              ├─ CORS middleware allows cross-origin
                              ├─ JSON parser parses body
                              │
                              └──> [BACKEND: authRoutes.js]
                                   ├─ Maps route to controller
                                   │
                                   └──> [BACKEND: authController.js - signup function]
                                        ├─ Validates all fields exist
                                        ├─ Checks passwords match
                                        ├─ Checks email not already used
                                        │
                                        └──> [BACKEND: User.js - save middleware]
                                             ├─ Runs pre-save hook
                                             ├─ Hashes password with bcryptjs
                                             │
                                             └──> [BACKEND: database query]
                                                  ├─ Inserts user to MongoDB
                                                  │
                                                  └──> [MONGODB ATLAS: Cloud Database]
                                                       ├─ Stores: name, email, hashed password
                                                       ├─ Returns: _id (user ID)
                                                       │
                                                       └──> [BACKEND: authController.js]
                                                            ├─ User created successfully
                                                            ├─ Calls generateToken(userId)
                                                            ├─ Creates JWT token
                                                            │
                                                            └──> [BACKEND: Response]
                                                                 ├─ success: true
                                                                 ├─ message: "User registered..."
                                                                 ├─ token: "eyJhbGc..."
                                                                 ├─ user: { id, name, email }
                                                                 │
                                                                 └──> [NETWORK: Internet]
                                                                      │
                                                                      └──> [FRONTEND: Response Handler]
                                                                           ├─ authService receives response
                                                                           ├─ Returns response.data
                                                                           │
                                                                           └──> [FRONTEND: AuthContext.js]
                                                                                ├─ Receives response
                                                                                ├─ Saves token to localStorage
                                                                                ├─ Saves user object to localStorage
                                                                                ├─ Updates auth state
                                                                                │
                                                                                └──> [FRONTEND: Signup.js]
                                                                                     ├─ Shows success message
                                                                                     ├─ Waits 2 seconds
                                                                                     ├─ Navigates to /contacts
                                                                                     │
                                                                                     └──> [FRONTEND: Contacts.js]
                                                                                          └─ Protected page loads
                                                                                             User can now manage contacts!
```

---

## 🔐 Protected Routes (JWT Authentication)

### How Protected Routes Work

```
1. USER VISITS /contacts WITHOUT TOKEN
   ├─ ProtectedRoute component checks isAuthenticated
   ├─ Token missing from localStorage
   └─ Redirect to /login

2. USER LOGS IN AND GETS TOKEN
   ├─ Token stored in localStorage
   ├─ isAuthenticated = true
   └─ Can now access /contacts

3. USER MAKES API REQUEST WITH TOKEN
   ├─ Add contact example:
   │  POST /api/contacts
   │  Headers: Authorization: "Bearer eyJhbGc..."
   │
   └─ Request interceptor adds token automatically

4. BACKEND RECEIVES REQUEST WITH TOKEN
   ├─ Middleware extracts token from header
   ├─ Verifies signature with JWT_SECRET
   ├─ Checks expiration (7 days)
   ├─ If valid → Sets req.userId = decoded.id
   └─ If invalid → Return 401 Unauthorized

5. BACKEND PROCESSES REQUEST
   ├─ Uses req.userId to get current user
   ├─ Fetches only this user's contacts
   ├─ Returns filtered data
   └─ Prevents users from seeing other users' data

6. RESPONSE SENT TO FRONTEND
   ├─ Success: Contacts list
   ├─ Expired token: Response interceptor catches 401
   │  └─ Clears localStorage
   │  └─ Redirects to /login
   └─ Error: Error message shown
```

---

## 💾 Database Collections

### Users Collection

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "John Doe",
  "email": "john@example.com",
  "password": "$2a$10$xL5kx9j...", // HASHED with bcryptjs
  "createdAt": ISODate("2026-02-12T10:30:00Z"),
  "updatedAt": ISODate("2026-02-12T10:30:00Z")
}
```

### Contacts Collection

```javascript
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "userId": ObjectId("507f1f77bcf86cd799439011"), // Reference to user
  "name": "Jane Smith",
  "phoneNumber": "9876543210",
  "email": "jane@example.com",
  "image": "image-1707645000000-123456789.jpg",
  "isDeleted": false,
  "createdAt": ISODate("2026-02-12T10:35:00Z"),
  "updatedAt": ISODate("2026-02-12T10:35:00Z")
}
```

---

## 🔍 Key Concepts Explained

### 1. **Middleware**

Middleware are functions that process requests before they reach controllers.

```
Request → Middleware 1 → Middleware 2 → Controller → Response
           (CORS)         (JSON parser)   (business logic)
```

### 2. **Controllers**

Controllers contain the business logic. They:
- Validate input
- Call database methods
- Format responses
- Handle errors

```javascript
// Example: authController.signup
signup = async (req, res) => {
  // 1. Extract data from request
  const { name, email, password } = req.body;
  
  // 2. Validate data
  if (!name || !email || !password) {
    return res.status(400).json({ success: false });
  }
  
  // 3. Execute business logic (save to DB)
  const user = await User.create({ name, email, password });
  
  // 4. Generate JWT token
  const token = generateToken(user._id);
  
  // 5. Send response
  return res.status(201).json({
    success: true,
    token,
    user: { id: user._id, name: user.name, email: user.email }
  });
}
```

### 3. **Soft Delete vs Hard Delete**

```
SOFT DELETE (What we use):
├─ Set isDeleted = true in database
├─ Data still in database
├─ Can be recovered
├─ Queries filter out deleted items
└─ Used for contacts

HARD DELETE (Permanent):
├─ DELETE FROM database
├─ Data removed completely
├─ Cannot be recovered
└─ Not used here (except admin)
```

### 4. **Password Hashing**

```
Plain Text Password: "SecurePass123@"
                 ↓
           bcryptjs (10 rounds)
                 ↓
Hashed Password: "$2a$10$xL5kx9jKl..."

When user logs in:
└─ Compares entered password with hashed
└─ If match → Grant access
└─ If no match → Deny access
```

### 5. **JWT Expiration**

```
Token Created: 2026-02-12 10:30:00
Expiry Set To: 7 days
Expires: 2026-02-19 10:30:00

After 7 days:
└─ Token invalid
└─ User must login again
└─ New token generated
```

---

## 🎯 Request-Response Cycle

### Signup Request Example

```
FRONTEND SENDS:
POST /api/auth/signup HTTP/1.1
Host: localhost:5000
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123@",
  "confirmPassword": "SecurePass123@"
}

BACKEND PROCESSES:
1. Receive request
2. Validate all fields
3. Hash password
4. Check email not used
5. Save to MongoDB
6. Generate JWT token

BACKEND RESPONDS:
HTTP/1.1 201 Created
Content-Type: application/json

{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Add Contact Request Example

```
FRONTEND SENDS:
POST /api/contacts HTTP/1.1
Host: localhost:5000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
Content-Type: multipart/form-data

FormData:
├─ name: "Jane Smith"
├─ phoneNumber: "9876543210"
├─ email: "jane@example.com"
└─ image: <file: photo.jpg>

BACKEND PROCESSES:
1. Middleware verifies JWT token
2. Extract userId from token
3. Validate form data
4. Save file with multer
5. Save contact with userId
6. Return contact object

BACKEND RESPONDS:
HTTP/1.1 201 Created

{
  "success": true,
  "message": "Contact created successfully",
  "contact": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "name": "Jane Smith",
    "phoneNumber": "9876543210",
    "email": "jane@example.com",
    "image": "image-1707645000000-789123.jpg",
    "isDeleted": false,
    "createdAt": "2026-02-12T10:35:00Z"
  }
}
```

---

## 📱 Frontend State Management

### React Context (AuthContext)

```
Provider Component (AuthContext.Provider)
    │
    ├──> Global State:
    │    ├─ user: { id, name, email }
    │    ├─ loading: boolean
    │    ├─ error: string
    │    └─ isAuthenticated: boolean
    │
    └──> Provides Functions:
         ├─ signup(name, email, password, confirmPassword)
         ├─ login(email, password)
         └─ logout()

Any component can use:
    └─ const { user, login, signup, logout } = useAuth();
```

### Component Hierarchy

```
App
├─ AuthProvider (wraps entire app)
│  └─ BrowserRouter
│     └─ Routes
│        ├─ /login → Login component
│        ├─ /signup → Signup component
│        └─ /contacts → ProtectedRoute
│           └─ Contacts component
│              ├─ Navbar component
│              ├─ ContactList component
│              └─ ContactForm component
```

---

## 🌐 Environment Variables

### Backend (.env)

```
PORT=5000
├─ Which port Express server listens on

MONGODB_URL=mongodb+srv://...
├─ Connection string to MongoDB Atlas
├─ Contains: username, password, cluster info

JWT_SECRET=your-secret-key-change-this-in-production
├─ Secret key to sign JWT tokens
├─ Used to verify tokens
├─ MUST be kept safe!

JWT_EXPIRE=7d
├─ How long JWT tokens last
├─ After 7 days, user must login again

NODE_ENV=development
├─ Environment: development, production, etc.
└─ Affects error messages, logging
```

### Frontend (.env)

```
REACT_APP_API_BASE_URL=http://localhost:5000/api
├─ Base URL for all API calls
├─ Used in axios to construct full URLs
├─ Example: /auth/signup → http://localhost:5000/api/auth/signup
```

---

## ✅ Security Features

### 1. **Password Hashing**
- Passwords never stored in plain text
- Hashed with bcryptjs (10 rounds)
- Cannot be reversed

### 2. **JWT Tokens**
- Users don't share passwords after login
- Token-based authentication
- Tokens expire after 7 days

### 3. **CORS**
- Only allows requests from your frontend
- Prevents unauthorized cross-origin requests

### 4. **Soft Deletes**
- Data recovery possible
- Audit trail maintained
- Prevents accidental permanent data loss

### 5. **Input Validation**
- Frontend validates with Yup
- Backend validates again
- Prevents malicious data

---

## 🎉 Complete User Journey

```
1. VISIT APP
   └─ User goes to http://localhost:3000
   └─ Redirected to /login page

2. CREATE ACCOUNT
   └─ Click "Sign up here"
   └─ Fill signup form
   └─ Submit → Backend creates user
   └─ JWT token returned
   └─ Redirected to /contacts

3. MANAGE CONTACTS
   ├─ View all contacts
   ├─ Add new contact
   ├─ Edit contact details
   ├─ Upload contact photo
   ├─ Delete contact (soft delete)
   └─ All operations need JWT token

4. LOGOUT
   └─ Click logout button
   └─ Token removed from localStorage
   └─ Redirected to /login

5. LOGOUT AND CLOSE BROWSER
   └─ All localStorage cleared
   └─ Session ends
   └─ Must login again next time
```

---

## 🔧 How to Debug

### Check Console Logs

```javascript
// In browser console (F12), you'll see:
"Attempting signup with: {name: 'John', email: '...'}"
"authService: Posting to /auth/signup"
"authService: Signup response: {success: true, ...}"
"AuthContext: User set and token saved"
"Signup successful"
```

### Check Network Tab

```
1. Open F12 → Network tab
2. Perform action (signup, add contact, etc.)
3. See requests:
   - Method: POST, GET, PUT, DELETE
   - Status: 200 (OK), 201 (Created), 400 (Error), 401 (Unauthorized)
   - Response: {success: true/false, ...}
```

### Check Backend Logs

```
Terminal shows:
POST /api/auth/signup 201 - response received
MongoDB Connected: cluster...
```

---

## 🎯 Summary

Your application works like this:

1. **User Interface** (React) - What user sees
2. **API Calls** (Axios) - Communication between frontend and backend
3. **Authentication** (JWT) - Secure user sessions
4. **Backend Logic** (Express) - Processes requests, validates data
5. **Database** (MongoDB) - Stores user and contact data
6. **Security** (Hashing, CORS) - Protects data and access

All these components work together to create a complete, secure contact management application!

---

**Congratulations on understanding the full architecture! 🚀**
