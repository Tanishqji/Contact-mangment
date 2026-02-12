import React from 'react';

const ContactList = ({ contacts, onEdit, onDelete }) => {
  if (!contacts || contacts.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Contacts Yet</h2>
        <p>Start by adding a new contact to get started</p>
      </div>
    );
  }

  return (
    <div className="contacts-grid">
      {contacts.map((contact) => (
        <div key={contact._id} className="contact-card">
          {contact.image && (
            <div className="contact-image">
              <img
                src={`${process.env.REACT_APP_API_BASE_URL?.replace('/api', '')}/uploads/${contact.image}`}
                alt={contact.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200?text=No+Image';
                }}
              />
            </div>
          )}
          <div className="contact-name">{contact.name}</div>
          <div className="contact-info">
            <strong>Phone:</strong> {contact.phoneNumber}
          </div>
          <div className="contact-info">
            <strong>Email:</strong> {contact.email}
          </div>
          <div className="contact-actions">
            <button
              onClick={() => onEdit(contact)}
              className="btn btn-primary btn-small"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(contact._id)}
              className="btn btn-danger btn-small"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
