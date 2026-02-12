const express = require('express');
const {
  createContact,
  getAllContacts,
  getContact,
  updateContact,
  deleteContact,
  permanentlyDeleteContact,
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');
const upload = require('../utils/upload');

const router = express.Router();

// All contact routes require authentication
router.use(protect);

router.post('/', upload.single('image'), createContact);
router.get('/', getAllContacts);
router.get('/:id', getContact);
router.put('/:id', upload.single('image'), updateContact);
router.delete('/:id', deleteContact);
router.delete('/:id/permanent', permanentlyDeleteContact);

module.exports = router;
