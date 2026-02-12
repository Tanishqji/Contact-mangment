# Contact Management MERN Stack Application

A complete, production-ready Contact Management application built with the MERN stack (MongoDB, Express, React, Node.js). This project includes full authentication, CRUD operations, image uploads, and comprehensive form validation.

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Installation & Setup](#installation--setup)
7. [Running the Application](#running-the-application)
8. [API Documentation](#api-documentation)
9. [Frontend Features](#frontend-features)
10. [Testing](#testing)
11. [Deployment](#deployment)
12. [Troubleshooting](#troubleshooting)

## Project Overview

This Contact Management application provides a complete solution for managing contacts with user authentication. Users can create accounts, login, and manage their contacts with full CRUD capabilities. The application features a clean and intuitive UI with robust validation on both frontend and backend.

## ✨ Features

### Backend Features
- ✅ JWT-based authentication system
- ✅ Secure password hashing (bcryptjs)
- ✅ Contact CRUD operations
- ✅ Soft delete functionality
- ✅ Image upload support
- ✅ MongoDB integration
- ✅ Comprehensive error handling
- ✅ Route protection with middleware
- ✅ CORS support

### Frontend Features
- ✅ User-friendly interface
- ✅ Login and Signup forms
- ✅ Protected routes
- ✅ Contact list with cards
- ✅ Create, Read, Update, Delete contacts
- ✅ Image upload with preview
- ✅ Real-time form validation (Formik + Yup)
- ✅ Error messages and success notifications
- ✅ Responsive design
- ✅ Session persistence

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Bcryptjs for password hashing
- **File Upload**: Multer
- **Environment**: dotenv

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **Form Management**: Formik
- **Validation**: Yup
- **HTTP Client**: Axios
- **Styling**: CSS3

## 📁 Project Structure

```
CRUD TASK/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Auth logic
│   │   └── contactController.js # Contact CRUD logic
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Contact.js           # Contact schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   └── contactRoutes.js     # Contact endpoints
│   ├── utils/
│   │   ├── tokenUtils.js        # JWT utilities
│   │   └── upload.js            # Multer configuration
│   ├── uploads/                 # Uploaded images directory
│   ├── .env                     # Environment variables
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                # Main server file
│   └── README.md
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js         # Navigation bar
    │   │   ├── Navbar.css
    │   │   ├── ContactList.js    # Contact display
    │   │   └── ContactForm.js    # Form component
    │   ├── context/
    │   │   └── AuthContext.js    # Auth state
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Contacts.js
    │   │   ├── AuthPages.css
    │   │   └── ContactPages.css
    │   ├── services/
    │   │   ├── api.js            # Axios instance
    │   │   └── authService.js    # API methods
    │   ├── styles/
    │   │   └── global.css
    │   ├── utils/
    │   │   └── validationSchemas.js  # Yup schemas
    │   ├── App.js
    │   ├── index.js
    │   └── .env
    ├── .gitignore
    ├── package.json
    └── README.md
```

## 📋 Prerequisites

### Required
- Node.js v14 or higher
- npm or yarn
- MongoDB (local installation or MongoDB Atlas account)

### Optional
- Git for version control
- Visual Studio Code (or any code editor)
- Postman (for API testing)

## 🚀 Installation & Setup

### Step 1: Clone/Download the Repository

```bash
cd "CRUD TASK"
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with the following variables:
```
PORT=5000
MONGODB_URL=mongodb://localhost:27017/contact-management
JWT_SECRET=your-super-secret-key-change-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/contact-management?retryWrites=true&w=majority
```

4. Ensure MongoDB is running:
```bash
# For local MongoDB
mongod
```

### Step 3: Frontend Setup

1. Navigate to the frontend directory:
```bash
cd ../frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

## ▶️ Running the Application

### Backend (Terminal 1)

```bash
cd backend
npm run dev
```

Expected output:
```
MongoDB Connected: localhost
Server running on port 5000
```

### Frontend (Terminal 2)

```bash
cd frontend
npm start
```

The browser should automatically open to `http://localhost:3000`

## 🔗 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123@",
  "confirmPassword": "SecurePass123@"
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123@"
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

### Contact Endpoints

#### Create Contact
```http
POST /contacts
Authorization: Bearer <token>
Content-Type: multipart/form-data

FormData:
- name: "Jane Smith"
- phoneNumber: "1234567890"
- email: "jane@example.com"
- image: <file>
```

#### Get All Contacts
```http
GET /contacts
Authorization: Bearer <token>
```

Response:
```json
{
  "success": true,
  "count": 2,
  "contacts": [
    {
      "_id": "contact_id",
      "name": "Jane Smith",
      "phoneNumber": "1234567890",
      "email": "jane@example.com",
      "image": "filename.jpg",
      "isDeleted": false,
      "createdAt": "2024-02-12T10:30:00.000Z"
    }
  ]
}
```

#### Get Single Contact
```http
GET /contacts/:id
Authorization: Bearer <token>
```

#### Update Contact
```http
PUT /contacts/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

#### Delete Contact (Soft Delete)
```http
DELETE /contacts/:id
Authorization: Bearer <token>
```

## 👨‍💼 Frontend Features

### Authentication System
- Secure signup with password validation
- Email-based login
- JWT token storage in localStorage
- Auto-logout on token expiration
- Protected routes with role-based access

### Contact Management
- Create new contacts with image
- View all contacts in grid layout
- Edit contact details and image
- Soft delete contacts
- Contact search (ready for implementation)

### Form Validation
All forms use Yup validation schemas:

**Password Requirements:**
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character (@$!%*?&)

**Email Validation:**
- Valid email format check

**Phone Number Validation:**
- Minimum 10 digits
- Support for + and - characters

## 🧪 Testing

### Manual Testing with Postman/CURL

1. **Test Signup:**
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "TestPass123@",
    "confirmPassword": "TestPass123@"
  }'
```

2. **Test Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123@"
  }'
```

3. **Test Create Contact (use token from login):**
```bash
curl -X POST http://localhost:5000/api/contacts \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "name=John Doe" \
  -F "phoneNumber=1234567890" \
  -F "email=john@example.com" \
  -F "image=@/path/to/image.jpg"
```

## 🌐 Deployment

### Backend Deployment (Heroku/Railway)

1. Create a Procfile:
```
web: node server.js
```

2. Set environment variables on your hosting platform
3. Deploy using git push or platform CLI

### Frontend Deployment (Vercel/Netlify)

1. Build the application:
```bash
npm run build
```

2. Deploy the `build/` folder to Vercel or Netlify

3. Update API URL in environment variables

## 🔍 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access (MongoDB Atlas)

**Port Already in Use:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend Issues

**API Connection Error:**
- Check backend is running on port 5000
- Verify REACT_APP_API_BASE_URL in .env
- Check CORS configuration

**Dependencies Installation Error:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Image Upload Issues

- Verify `uploads/` directory exists
- Check file size (max 10MB)
- Ensure image format is supported (JPG, PNG, GIF)

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs)
- [Express.js Guide](https://expressjs.com)
- [React Documentation](https://react.dev)
- [MongoDB Manual](https://docs.mongodb.com)
- [Formik Documentation](https://formik.org)
- [Yup Documentation](https://github.com/jquense/yup)

## 📄 License

This project is provided as-is for educational and development purposes.

## 🤝 Support

For issues, questions, or contributions:
1. Check the README files in backend/ and frontend/ directories
2. Review the error messages in browser console and terminal
3. Ensure all prerequisites are installed correctly

---

**Happy Coding! 🚀**

Last Updated: February 12, 2026
