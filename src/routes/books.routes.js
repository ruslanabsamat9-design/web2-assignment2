
const express = require('express');
const router = express.Router();

const booksController = require('../controllers/books.controller');
const validate = require('../middleware/validate');

function methodNotAllowed(allowedMethods) {
  return (req, res) => {
    res.set('Allow', allowedMethods);

    res.status(405).json({
      error: {
        status: 405,
        message: 'Method not allowed'
      }
    });
  };
}

// GET /api/books
// POST /api/books
router.route('/')
  .get(booksController.getAllBooks)
  .post(validate('create'), booksController.createBook)
  .all(methodNotAllowed('GET, POST'));

// GET /api/books/author/:author
router.route('/author/:author')
  .get(booksController.getBooksByAuthor)
  .all(methodNotAllowed('GET'));

// GET /api/books/:id
// PUT /api/books/:id
// PATCH /api/books/:id
// DELETE /api/books/:id
router.route('/:id')
  .get(booksController.getBookById)
  .put(validate('update'), booksController.updateBook)
  .patch(validate('patch'), booksController.patchBook)
  .delete(booksController.deleteBook)
  .all(methodNotAllowed('GET, PUT, PATCH, DELETE'));

module.exports = router;
