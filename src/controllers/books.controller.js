
const booksModel = require('../models/books.model');

// GET /api/books
async function getAllBooks(req, res) {
    const books = await booksModel.findAll(req.query.author);

    res.status(200).json({
        count: books.length,
        data: books
    });
}

// GET /api/books/:id
async function getBookById(req, res) {
    const book = await booksModel.findById(req.params.id);

    if (!book) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Book not found'
            }
        });
    }

    res.status(200).json({
        data: book
    });
}

// GET /api/books/author/:author
async function getBooksByAuthor(req, res) {
    const books = await booksModel.findAll(req.params.author);

    res.status(200).json({
        count: books.length,
        data: books
    });
}

// POST /api/books
async function createBook(req, res) {
    const book = await booksModel.create(req.body);

    res.set('Location', `/api/books/${book.id}`);

    res.status(201).json({
        data: book
    });
}

// PUT /api/books/:id
async function updateBook(req, res) {
    const book = await booksModel.update(
        req.params.id,
        req.body
    );

    if (!book) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Book not found'
            }
        });
    }

    res.status(200).json({
        data: book
    });
}

// PATCH /api/books/:id
async function patchBook(req, res) {
    const book = await booksModel.patch(
        req.params.id,
        req.body
    );

    if (!book) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Book not found'
            }
        });
    }

    res.status(200).json({
        data: book
    });
}

// DELETE /api/books/:id
async function deleteBook(req, res) {
    const deleted = await booksModel.remove(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: 'Book not found'
            }
        });
    }

    res.status(204).send();
}

module.exports = {
    getAllBooks,
    getBookById,
    getBooksByAuthor,
    createBook,
    updateBook,
    patchBook,
    deleteBook
};
