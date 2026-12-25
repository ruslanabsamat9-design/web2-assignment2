
const test = require('node:test');
const assert = require('node:assert/strict');

const booksModel = require('../src/models/books.model');

test('valid book should pass validation', () => {
  const book = {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    year: 1937,
    isRead: false
  };

  assert.deepEqual(booksModel.validateBook(book), []);
});

test('empty title should fail validation', () => {
  const book = {
    title: '',
    author: 'J.K. Rowling',
    year: 1997,
    isRead: true
  };

  const errors = booksModel.validateBook(book);

  assert.ok(errors.length > 0);
});

test('invalid year should fail validation', () => {
  const book = {
    title: 'Test Book',
    author: 'Test Author',
    year: 'abc',
    isRead: false
  };

  const errors = booksModel.validateBook(book);

  assert.ok(errors.some(error => error.includes('year')));
});

test('PATCH with empty body should fail validation', () => {
  const errors = booksModel.validateBook({}, true);

  assert.ok(errors.length > 0);
});

test('unknown fields should fail validation', () => {
  const book = {
    title: 'Test Book',
    author: 'Test Author',
    year: 2020,
    isRead: false,
    price: 100
  };

  const errors = booksModel.validateBook(book);

  assert.ok(errors.some(error => error.includes('price')));
});
