
const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const dataFile = path.join(__dirname, '../../data/books.json');

// Read all books from JSON file
async function readBooks() {
    const data = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(data);
}

// Save books to JSON file
async function writeBooks(books) {
    await fs.writeFile(dataFile, JSON.stringify(books, null, 2));
}

// Validate book data
function validateBook(body, partial = false) {
    const errors = [];

    const allowedFields = ['title', 'author', 'year', 'isRead'];
    const requiredFields = ['title', 'author', 'year', 'isRead'];

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return ['Request body must be a JSON object'];
    }

    for (const field of Object.keys(body)) {
        if (!allowedFields.includes(field)) {
            errors.push(`${field} is not allowed`);
        }
    }

    if (!partial) {
        for (const field of requiredFields) {
            if (!(field in body)) {
                errors.push(`${field} is required`);
            }
        }
    } else if (Object.keys(body).length === 0) {
        errors.push('At least one field is required');
    }

    if ('title' in body &&
        (typeof body.title !== 'string' || !body.title.trim())) {
        errors.push('title must be a non-empty string');
    }

    if ('author' in body &&
        (typeof body.author !== 'string' || !body.author.trim())) {
        errors.push('author must be a non-empty string');
    }

    if ('year' in body &&
        (!Number.isInteger(body.year) ||
        body.year < 1450 ||
        body.year > new Date().getFullYear())) {
        errors.push(`year must be an integer between 1450 and ${new Date().getFullYear()}`);
    }

    if ('isRead' in body && typeof body.isRead !== 'boolean') {
        errors.push('isRead must be a boolean');
    }

    return errors;
}

// Get all books
async function findAll(author) {
    const books = await readBooks();

    if (!author) {
        return books;
    }

    return books.filter(
        book => book.author.toLowerCase() === author.toLowerCase()
    );
}

// Find one book by ID
async function findById(id) {
    const books = await readBooks();
    return books.find(book => book.id === id);
}

// Create a new book
async function create(body) {
    const books = await readBooks();

    const newBook = {
        id: crypto.randomUUID(),
        title: body.title.trim(),
        author: body.author.trim(),
        year: body.year,
        isRead: body.isRead,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    books.push(newBook);
    await writeBooks(books);

    return newBook;
}

// Replace all editable fields
async function update(id, body) {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    const updatedBook = {
        ...books[index],
        title: body.title.trim(),
        author: body.author.trim(),
        year: body.year,
        isRead: body.isRead,
        updatedAt: new Date().toISOString()
    };

    books[index] = updatedBook;
    await writeBooks(books);

    return updatedBook;
}

// Update only provided fields
async function patch(id, body) {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    const updatedBook = {
        ...books[index],
        ...body,
        updatedAt: new Date().toISOString()
    };

    if (typeof updatedBook.title === 'string') {
        updatedBook.title = updatedBook.title.trim();
    }

    if (typeof updatedBook.author === 'string') {
        updatedBook.author = updatedBook.author.trim();
    }

    books[index] = updatedBook;
    await writeBooks(books);

    return updatedBook;
}

// Delete a book
async function remove(id) {
    const books = await readBooks();
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return false;
    }

    books.splice(index, 1);
    await writeBooks(books);

    return true;
}

module.exports = {
    readBooks,
    validateBook,
    findAll,
    findById,
    create,
    update,
    patch,
    remove
};
