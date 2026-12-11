# Book Management API

A REST API built with Node.js and Express to manage a collection of books.

## Features

- Get all books.
- Get a single book by ID.
- Add a new book.
- Update an existing book.
- Delete a book.
- Filter books by category and availability.
- Pagination support.
- Input validation and error handling.

## Technologies

- Node.js
- Express.js
- Postman

## Installation

1. Clone the repository:

   git clone YOUR_REPOSITORY_LINK

2. Open the project folder:

   cd "Book Management API"

3. Install dependencies:

   npm install

## Run the project

npm start

The server will run at:

http://localhost:3000

## API Endpoints

| Method | Endpoint   | Description      |
| ------ | ---------- | ---------------- |
| GET    | /books     | Get all books    |
| GET    | /books/:id | Get a book by ID |
| POST   | /books     | Add a new book   |
| PUT    | /books/:id | Update a book    |
| DELETE | /books/:id | Delete a book    |

## Query Parameters

Filter by category:

/books?category=Programming

Filter by availability:

/books?available=true

Combine filters:

/books?category=Programming&available=true

## Pagination

/books?page=1&limit=3

## Data Storage

Books are stored in an in-memory JavaScript array.
No database is used.

## Author

Mohamed Taha
