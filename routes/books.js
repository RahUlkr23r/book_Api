const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const { validateCreateBook, validateGetBooks } = require('../middleware/validate');

// Create a new book
router.post('/', validateCreateBook, booksController.createBook);

// Get all books with filtering and pagination
router.get('/', validateGetBooks, booksController.getBooks);

// Get a single book by ID
router.get('/:id', booksController.getBookById);

// Delete a book
router.delete('/:id', booksController.deleteBook);

module.exports = router;