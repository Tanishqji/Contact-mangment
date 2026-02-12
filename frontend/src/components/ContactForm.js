import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { contactValidationSchema } from '../utils/validationSchemas';

const ContactForm = ({ contact, onSubmit, onCancel }) => {
  const [previewImage, setPreviewImage] = useState(
    contact?.image
      ? `${process.env.REACT_APP_API_BASE_URL?.replace('/api', '')}/uploads/${contact.image}`
      : null
  );

  const handleImageChange = (event, setFieldValue) => {
    const file = event.currentTarget.files[0];
    if (file) {
      setFieldValue('image', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="form-container">
      <h2>{contact ? 'Edit Contact' : 'Add New Contact'}</h2>

      <Formik
        initialValues={{
          name: contact?.name || '',
          phoneNumber: contact?.phoneNumber || '',
          email: contact?.email || '',
          image: null,
        }}
        validationSchema={contactValidationSchema}
        onSubmit={onSubmit}
      >
        {({ isSubmitting, isValid, dirty, setFieldValue, values }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="name">Contact Name *</label>
              <Field
                type="text"
                id="name"
                name="name"
                placeholder="Enter contact name"
                className="form-control"
              />
              <ErrorMessage name="name" component="div" className="error-text" />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <Field
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                placeholder="Enter phone number (min 10 digits)"
                className="form-control"
              />
              <ErrorMessage
                name="phoneNumber"
                component="div"
                className="error-text"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <Field
                type="email"
                id="email"
                name="email"
                placeholder="Enter email address"
                className="form-control"
              />
              <ErrorMessage name="email" component="div" className="error-text" />
            </div>

            <div className="form-group">
              <label>Contact Photo</label>
              <div className="file-input-wrapper">
                <label htmlFor="image" className="file-input-label">
                  <input
                    type="file"
                    id="image"
                    name="image"
                    accept="image/*"
                    onChange={(event) =>
                      handleImageChange(event, setFieldValue)
                    }
                  />
                  {previewImage ? 'Change Photo' : 'Choose Photo'}
                </label>
              </div>
              {previewImage && (
                <div className="file-preview">
                  <img src={previewImage} alt="Preview" />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  (!isValid && dirty) ||
                  (!dirty && !contact)
                }
                className="btn btn-success"
              >
                {isSubmitting
                  ? 'Saving...'
                  : contact
                  ? 'Update Contact'
                  : 'Add Contact'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
