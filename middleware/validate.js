const { body, query, validationResult } = require('express-validator');

const validateCreateBook = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isString()
    .withMessage('Name must be a string')
    .trim(),
  
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .isString()
    .withMessage('Description must be a string')
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters')
    .trim(),
  
  body('author')
    .notEmpty()
    .withMessage('Author is required')
    .isString()
    .withMessage('Author must be a string')
    .trim(),
  
  body('publishDate')
    .notEmpty()
    .withMessage('Publish date is required')
    .isISO8601()
    .withMessage('Publish date must be in ISO 8601 format (YYYY-MM-DD)'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

const validateGetBooks = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('Limit must be between 1 and 50'),
  
  query('sortBy')
    .optional()
    .isIn(['name', 'author', 'publishDate'])
    .withMessage('sortBy must be one of: name, author, publishDate'),
  
  query('sortOrder')
    .optional()
    .isIn(['ASC', 'DESC', 'asc', 'desc'])
    .withMessage('sortOrder must be ASC or DESC'),
  
  query('fromDate')
    .optional()
    .isISO8601()
    .withMessage('fromDate must be in ISO 8601 format'),
  
  query('toDate')
    .optional()
    .isISO8601()
    .withMessage('toDate must be in ISO 8601 format'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateCreateBook, validateGetBooks };