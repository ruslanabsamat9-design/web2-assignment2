
const express = require('express');

const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const booksRouter = require('./routes/books.routes');

const app = express();

// 1. Request ID
app.use(requestId);

// 2. Logger
app.use(logger);

// 3. JSON parser
app.use(express.json());

// 4. Main information route
app.get('/', (req, res) => {
  res.status(200).json({
    fullName: 'Ruslan Absamat',
    group: 'SE-2534',
    variant: 1,
    resource: 'Books'
  });
});

// 5. Books API
app.use('/api/books', booksRouter);

// 6. Unknown routes
app.use(notFound);

// 7. Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
