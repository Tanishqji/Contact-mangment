# Contact Management CRUD Application - Backend

A Node.js/Express backend API for managing contacts with JWT authentication, built with MongoDB and designed to support the Contact Management frontend application.

## Features

- **Authentication**: JWT-based secure user authentication
- **User Management**: Signup and login functionality
- **Contact CRUD Operations**: Create, Read, Update, and Delete contacts
- **Soft Delete**: Contacts are soft-deleted (not permanently removed from DB)
- **Image Upload**: Support for contact profile images
- **Error Handling**: Comprehensive error handling and validation
- **Security**: Password hashing with bcryptjs, CORS support

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Bcryptjs for password hashing
- Multer for file uploads

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory and configure:
```
PORT=5000
MONGODB_URL=mongodb://localhost:27017/contact-management
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

## Running the Application

### Development Mode (with Nodemon)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/api/auth/signup` - Register a new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/me` - Get current user (Protected)

### Contacts
- **POST** `/api/contacts` - Create a new contact (Protected, supports image upload)
- **GET** `/api/contacts` - Get all contacts (Protected)
- **GET** `/api/contacts/:id` - Get a specific contact (Protected)
- **PUT** `/api/contacts/:id` - Update a contact (Protected, supports image upload)
- **DELETE** `/api/contacts/:id` - Soft delete a contact (Protected)

## Authentication

All contact routes require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Database Schema

### User Model
- `name`: String (required)
- `email`: String (unique, required)
- `password`: String (hashed, required)
- `timestamps`: CreatedAt, UpdatedAt

### Contact Model
- `userId`: ObjectId (reference to User, required)
- `name`: String (required)
- `phoneNumber`: String (required, validated)
- `email`: String (required, validated)
- `image`: String (optional, filename of uploaded image)
- `isDeleted`: Boolean (default: false, for soft delete)
- `timestamps`: CreatedAt, UpdatedAt

## Error Handling

The API returns consistent error responses:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## File Upload

Images are stored in the `uploads/` directory. Maximum file size: 10MB
Supported formats: JPEG, JPG, PNG, GIF

## Security Features

- Password hashing with bcryptjs (10 salt rounds)
- JWT token expiration (7 days by default)
- MongoDB injection prevention
- CORS enabled for frontend communication
- Email validation
- Phone number validation

## Future Improvements

- Add refresh token mechanism
- Implement rate limiting
- Add admin functionalities
- Database integration for image storage (AWS S3, etc.)
- Add contact search and filtering
- Implement contact grouping/categories

## Support

For issues or questions, please refer to the project documentation or contact the development team.
