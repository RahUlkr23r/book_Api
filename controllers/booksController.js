const Book = require('../models/Book');

const booksController = {
  // Create a new book
  async createBook(req, res, next) {
    try {
      const book = await Book.create(req.body);
      res.status(201).json({
        message: 'Book created successfully',
        data: book
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all books with filtering, searching, and pagination
  async getBooks(req, res, next) {
    try {
      const {
        search,
        author,
        fromDate,
        toDate,
        page = 1,
        limit = 10,
        sortBy = 'name',
        sortOrder = 'ASC'
      } = req.query;

      const filters = {
        search,
        author,
        fromDate,
        toDate,
        page: parseInt(page),
        limit: Math.min(parseInt(limit), 50), // Enforce max limit of 50
        sortBy,
        sortOrder: sortOrder.toUpperCase()
      };

      const result = await Book.findAll(filters);
      
      res.json({
        message: 'Books retrieved successfully',
        data: result.data,
        pagination: result.pagination
      });
    } catch (error) {
      next(error);
    }
  },

  // Get a single book by ID
  async getBookById(req, res, next) {
    try {
      const book = await Book.findById(req.params.id);
      
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }
      
      res.json({
        message: 'Book retrieved successfully',
        data: book
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete a book
  async deleteBook(req, res, next) {
    try {
      const book = await Book.findById(req.params.id);
      
      if (!book) {
        return res.status(404).json({ error: 'Book not found' });
      }
      
      await Book.delete(req.params.id);
      
      res.json({
        message: 'Book deleted successfully'
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = booksController;