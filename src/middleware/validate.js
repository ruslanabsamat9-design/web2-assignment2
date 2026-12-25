
const booksModel = require('../models/books.model');

function validate(mode) {
  return (req, res, next) => {
    const isPartial = mode === 'patch';

    const errors = booksModel.validateBook(req.body, isPartial);

    if (errors.length > 0) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: errors
        }
      });
    }

    next();
  };
}

module.exports = validate;
