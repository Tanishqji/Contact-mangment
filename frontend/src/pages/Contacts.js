import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useAuth } from '../context/AuthContext';
import { contactService } from '../services/authService';
import { contactValidationSchema } from '../utils/validationSchemas';
import Navbar from '../components/Navbar';
import ContactList from '../components/ContactList';
import ContactForm from '../components/ContactForm';
import './ContactPages.css';

const Contacts = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchContacts();
  }, [isAuthenticated, navigate]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await contactService.getAllContacts();
      setContacts(response.contacts || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async (values, { resetForm, setSubmitting }) => {
    try {
      setError('');
      setSuccess('');
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('phoneNumber', values.phoneNumber);
      formData.append('email', values.email);
      if (values.image) {
        formData.append('image', values.image);
      }

      if (editingContact) {
        await contactService.updateContact(editingContact._id, formData);
        setSuccess('Contact updated successfully');
      } else {
        await contactService.createContact(formData);
        setSuccess('Contact created successfully');
      }

      resetForm();
      setShowForm(false);
      setEditingContact(null);
      await fetchContacts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save contact');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleDeleteContact = async (contactId) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        setError('');
        setSuccess('');
        await contactService.deleteContact(contactId);
        setSuccess('Contact deleted successfully');
        await fetchContacts();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete contact');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-20">
        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {!showForm ? (
          <div>
            <div className="contacts-header">
              <h1>My Contacts</h1>
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-success"
              >
                + Add New Contact
              </button>
            </div>

            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
              </div>
            ) : (
              <ContactList
                contacts={contacts}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
              />
            )}
          </div>
        ) : (
          <ContactForm
            contact={editingContact}
            onSubmit={handleAddContact}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
};

export default Contacts;
