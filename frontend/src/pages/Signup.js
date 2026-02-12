import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useAuth } from '../context/AuthContext';
import { signupValidationSchema } from '../utils/validationSchemas';
import './AuthPages.css';

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [apiError, setApiError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSignup = async (values, { setSubmitting }) => {
    try {
      setApiError('');
      setSuccessMessage('');
      console.log('Attempting signup with:', { name: values.name, email: values.email });

      await signup(values.name, values.email, values.password, values.confirmPassword);

      setSuccessMessage('Account created successfully! Redirecting...');
      console.log('Signup successful');
      setTimeout(() => navigate('/contacts'), 2000);
    } catch (error) {
      console.error('Signup error:', error);

      let errorMessage = 'Signup failed';

      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        errorMessage = 'Network Error: Backend server is unreachable. Please ensure the backend is running.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setApiError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="auth-title">Create Account</h1>

        {apiError && <div className="alert alert-error">{apiError}</div>}
        {successMessage && <div className="alert alert-success">{successMessage}</div>}

        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
          }}
          validationSchema={signupValidationSchema}
          onSubmit={handleSignup}
        >
          {({ isSubmitting, isValid, dirty }) => (
            <Form className="auth-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <Field
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  className="form-control"
                />
                <ErrorMessage name="name" component="div" className="error-text" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  className="form-control"
                />
                <ErrorMessage name="email" component="div" className="error-text" />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <Field
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter password (min 8 chars, uppercase, lowercase, number, special char)"
                  className="form-control"
                />
                <ErrorMessage name="password" component="div" className="error-text" />
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <Field
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  className="form-control"
                />
                <ErrorMessage name="confirmPassword" component="div" className="error-text" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-block"
              >
                {isSubmitting ? 'Creating Account...' : 'Sign Up'}
              </button>
            </Form>
          )}
        </Formik>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
