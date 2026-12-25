
# Assignment 2 — Web Application Architecture with Express

## Student Information

- **Full Name:** Ruslan Absamat
- **Group:** SE-2534
- **Variant:** 1
- **Resource:** Books
- **Technology:** Node.js, Express 5

## Project Description

This project is a REST API for managing books.
It was rebuilt using Express 5 and follows the MVC architecture.

The application stores book records in a JSON file.

## Technologies

- Node.js
- Express 5
- JavaScript
- JSON
- Postman

## Installation

1. Clone or download the project.
2. Open the project folder in the terminal.
3. Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

For development mode:

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/books | Get all books |
| GET | /api/books/:id | Get a book by ID |
| GET | /api/books/author/:author | Get books by author |
| POST | /api/books | Create a book |
| PUT | /api/books/:id | Replace a book |
| PATCH | /api/books/:id | Update part of a book |
| DELETE | /api/books/:id | Delete a book |

## Validation

The API validates incoming data for POST, PUT and PATCH requests.

Book fields:
- title — non-empty string
- author — non-empty string
- year — integer between 1450 and the current year
- isRead — boolean

Invalid data returns HTTP 400 with validation details.

## Error Handling

The application handles:
- Invalid JSON — 400
- Validation errors — 400
- Book not found — 404
- Unsupported HTTP method — 405
- Unknown route — 404
- Internal server errors — 500

## Project Architecture

The project uses the MVC architecture:

1. Routes receive HTTP requests and connect them to controllers.
2. Controllers process requests and prepare responses.
3. Models handle book data and JSON file operations.
4. Middleware handles request IDs, logging, validation and errors.

Express replaces several low-level tasks from Assignment 1:
- Manual HTTP server and request routing.
- Manual URL and route parameter parsing.
- Manual JSON request body parsing.
- Manual response status and JSON formatting.

## Testing

The API was tested using Postman.

The Postman collection is located in:

`postman/assignment2.postman_collection.json`

It contains requests for all API endpoints and five required error cases.

## AI Usage Statement

AI tools were used to assist with understanding Express 5, MVC architecture, middleware implementation, debugging and README preparation. The project was reviewed and tested by the student.

