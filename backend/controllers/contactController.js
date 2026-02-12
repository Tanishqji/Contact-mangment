const Contact = require('../models/Contact');
const fs = require('fs').promises;
const path = require('path');

// Create Contact
const createContact = async (req, res, next) => {
  try {
    const { name, phoneNumber, email } = req.body;
    let image = null;

    // Validation
    if (!name || !phoneNumber || !email) {
      if (req.file) {
        await fs.unlink(req.file.path).catch(() => {});
      }
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    if (req.file) {
      image = req.file.filename;
    }

    const contact = await Contact.create({
      userId: req.userId,
      name,
      phoneNumber,
      email,
      image,
    });

    return res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      contact,
    });
  } catch (error) {
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

// Get all contacts
const getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find({
      userId: req.userId,
      isDeleted: false,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    });
  } catch (error) {
    next(error);
  }
};

// Get single contact
const getContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      userId: req.userId,
      isDeleted: false,
    });

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    return res.status(200).json({
      success: true,
      contact,
    });
  } catch (error) {
    next(error);
  }
};

// Update contact
const updateContact = async (req, res, next) => {
  try {
    const { name, phoneNumber, email } = req.body;

    let contact = await Contact.findOne({
      _id: req.params.id,
      userId: req.userId,
      isDeleted: false,
    });

    if (!contact) {
      if (req.file) {
        await fs.unlink(req.file.path).catch(() => {});
      }
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    // Update fields
    if (name) contact.name = name;
    if (phoneNumber) contact.phoneNumber = phoneNumber;
    if (email) contact.email = email;

    // Update image if new one is provided
    if (req.file) {
      if (contact.image) {
        const oldImagePath = path.join('uploads', contact.image);
        await fs.unlink(oldImagePath).catch(() => {});
      }
      contact.image = req.file.filename;
    }

    await contact.save();

    return res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      contact,
    });
  } catch (error) {
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

// Soft delete contact
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    contact.isDeleted = true;
    await contact.save();

    return res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Permanently delete contact (Admin only - optional)
const permanentlyDeleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    if (contact.image) {
      const imagePath = path.join('uploads', contact.image);
      await fs.unlink(imagePath).catch(() => {});
    }

    await Contact.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Contact permanently deleted',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createContact,
  getAllContacts,
  getContact,
  updateContact,
  deleteContact,
  permanentlyDeleteContact,
};
