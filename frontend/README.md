# Contact Management Application - Frontend

A modern React.js frontend application for managing contacts with authentication, built with Formik and Yup for form validation.

## Features

- **User Authentication**: Secure login and signup with JWT tokens
- **Contact Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Form Validation**: Client-side validation using Formik and Yup
- **Image Upload**: Support for contact profile images
- **Responsive Design**: Clean and intuitive user interface
- **Protected Routes**: Route protection for authenticated users
- **Error Handling**: User-friendly error messages

## Tech Stack

- React 18
- React Router v6
- Formik (Form state management)
- Yup (Schema validation)
- Axios (HTTP client)
- CSS3 (Styling)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

## Running the Application

### Development Mode
```bash
npm start
```

The application will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.js       # Top navigation bar
│   ├── ContactList.js  # Contact cards display
│   └── ContactForm.js  # Contact creation/editing form
├── pages/              # Page components
│   ├── Login.js        # Login page
│   ├── Signup.js       # Signup page
│   └── Contacts.js     # Main contacts page
├── context/            # React context
│   └── AuthContext.js  # Authentication state management
├── services/           # API services
│   ├── api.js          # Axios instance with interceptors
│   └── authService.js  # API methods for auth and contacts
├── utils/              # Utility functions
│   └── validationSchemas.js  # Yup validation schemas
├── styles/             # CSS files
│   └── global.css      # Global styles
└── App.js              # Main application component
```

## Features Explanation

### 1. Authentication
- **Signup**: Create new account with name, email, password validation
- **Login**: Authenticate with email and password
- **JWT Storage**: Token stored in localStorage for persistent sessions
- **Auto-Logout**: Automatically logs out user if token is invalid/expired

### 2. Contact Management
- **Add Contact**: Create new contact with image upload
- **View Contacts**: Display all contacts in a responsive grid
- **Edit Contact**: Update contact details and image
- **Delete Contact**: Soft delete contacts (marked as deleted in DB)

### 3. Form Validation (Yup Schemas)

#### Signup Validation:
- Name: 2-50 characters
- Email: Valid email format
- Password: Min 8 chars, uppercase, lowercase, number, special character
- Confirm Password: Must match password field

#### Login Validation:
- Email: Valid email format
- Password: Required field

#### Contact Validation:
- Name: 2-50 characters
- Phone: Valid format with min 10 digits
- Email: Valid email format
- Image: Optional, image file only

## Password Requirements

Passwords must contain:
- At least 8 characters
- One uppercase letter (A-Z)
- One lowercase letter (a-z)
- One number (0-9)
- One special character (@$!%*?&)

Example: `SecurePass123@`

## API Integration

The application uses Axios interceptors to:
- Add JWT token to all requests automatically
- Handle 401 errors by redirecting to login
- Provide consistent error messages

## File Upload

- Accepted formats: JPEG, JPG, PNG, GIF
- Maximum file size: 10MB
- Images displayed in contact cards

## Routes

- `/` - Redirects to /login or /contacts based on auth
- `/login` - Login page
- `/signup` - Signup page
- `/contacts` - Main contacts management page (Protected)

## Component Features

### AuthContext
- Manages user authentication state
- Provides signup, login, logout functions
- Persists session using localStorage
- Provides useAuth hook for easy access

### ContactForm
- Handles both create and edit operations
- Image preview before upload
- Real-time validation feedback
- Auto-populated for edit mode

### ContactList
- Displays contacts in grid layout
- Edit and delete buttons for each contact
- Contact image display
- Empty state message when no contacts

### Navbar
- Displays logged-in user name
- Logout functionality

## Error Handling

- Validation error messages appear below fields
- API error messages displayed in alert boxes
- Network errors handled gracefully
- User-friendly error messages

## Security Features

- JWT token validation
- Protected routes
- Secure password storage (backend hashing)
- CORS enabled communication
- Input validation before submission

## Performance Optimization

- Lazy loading of forms
- Efficient state management
- Image size optimization
- Responsive image loading

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add search and filter functionality
- Contact grouping/categories
- Add contact groups
- Mobile app version
- Dark mode support
- Export contacts to CSV
- Contact backup and restore

## Troubleshooting

### Login/Signup not working
- Ensure backend API is running on port 5000
- Check .env REACT_APP_API_BASE_URL is correct
- Clear browser cache and cookies

### Images not loading
- Verify backend uploads folder has correct permissions
- Check image file format is supported
- Ensure file size is under 10MB

### Form validation not appearing
- Clear browser cache
- Restart development server with `npm start`
- Check browser console for errors

## Support

For issues or questions, please refer to the project documentation or contact the development team.
