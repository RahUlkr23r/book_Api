const { pool } = require('../config/database');

class Book {
  static async create(bookData) {
    const { name, description, author, publishDate } = bookData;
    const [result] = await pool.query(
      'INSERT INTO books (name, description, author, publishDate) VALUES (?, ?, ?, ?)',
      [name, description, author, publishDate]
    );
    
    const [book] = await pool.query('SELECT * FROM books WHERE id = ?', [result.insertId]);
    return book[0];
  }

  static async findAll(filters = {}) {
    const {
      search,
      author,
      fromDate,
      toDate,
      page = 1,
      limit = 10,
      sortBy = 'name',
      sortOrder = 'ASC'
    } = filters;

    let query = 'SELECT * FROM books WHERE 1=1';
    const params = [];

    // Apply search filter
    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    // Apply author filter
    if (author) {
      query += ' AND author = ?';
      params.push(author);
    }

    // Apply date range filter
    if (fromDate) {
      query += ' AND publishDate >= ?';
      params.push(fromDate);
    }

    if (toDate) {
      query += ' AND publishDate <= ?';
      params.push(toDate);
    }

    // Validate and apply sorting
    const validSortColumns = ['name', 'author', 'publishDate'];
    const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'name';
    const order = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
    
    query += ` ORDER BY ${sortColumn} ${order}`;

    // Apply pagination
    const offset = (page - 1) * limit;
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [books] = await pool.query(query, params);
    
    // Get total count for pagination metadata
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
    const countParams = params.slice(0, -2); // Remove LIMIT and OFFSET params
    const [countResult] = await pool.query(countQuery.split('ORDER BY')[0], countParams);
    
    return {
      data: books,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: countResult[0].total,
        totalPages: Math.ceil(countResult[0].total / limit)
      }
    };
  }

  static async findById(id) {
    const [books] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
    return books[0];
  }

  static async delete(id) {
    await pool.query('DELETE FROM books WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Book;