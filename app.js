
const express = require('express');
const { randomUUID } = require('crypto');

const app = express();
const PORT = 3000;

app.use(express.json());


let books = [
    {
        id: '1',
        title: 'The Silent Garden',
        author: 'Nora Blake',
        category: 'Fiction',
        publishedYear: 2018,
        available: true
    },
    {
        id: '2',
        title: 'JavaScript in Action',
        author: 'Daniel Foster',
        category: 'Programming',
        publishedYear: 2022,
        available: true
    },
    {
        id: '3',
        title: 'Beyond the Stars',
        author: 'Lena Brooks',
        category: 'Science',
        publishedYear: 2020,
        available: false
    },
    {
        id: '4',
        title: 'The Art of Thinking',
        author: 'Oliver Reed',
        category: 'Education',
        publishedYear: 2019,
        available: true
    },
    {
        id: '5',
        title: 'Python Made Simple',
        author: 'Maya Collins',
        category: 'Programming',
        publishedYear: 2023,
        available: false
    }
];


function validateBook(data) {
    const { title, author, category, publishedYear, available } = data;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof author !== 'string' || !author.trim() ||
        typeof category !== 'string' || !category.trim() ||
        publishedYear === undefined ||
        !Number.isInteger(publishedYear) ||
        publishedYear <= 0
    ) {
        return 'Please provide valid title, author, category and publishedYear.';
    }

    if (available !== undefined && typeof available !== 'boolean') {
        return 'Available must be true or false.';
    }

    return null;
}


app.get('/books', (req, res) => {
    let result = [...books];

    const { category, available, page, limit } = req.query;

    
    if (category !== undefined) {
        result = result.filter(
            book => book.category.toLowerCase() === category.toLowerCase()
        );
    }

  
    if (available !== undefined) {
        if (available !== 'true' && available !== 'false') {
            return res.status(400).json({
                message: 'Available must be true or false.'
            });
        }

        result = result.filter(
            book => book.available === (available === 'true')
        );
    }

   
    if (page !== undefined || limit !== undefined) {
        const currentPage = page === undefined ? 1 : Number(page);
        const pageLimit = limit === undefined ? 3 : Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            !Number.isInteger(pageLimit) ||
            currentPage < 1 ||
            pageLimit < 1
        ) {
            return res.status(400).json({
                message: 'Page and limit must be positive integers.'
            });
        }

        const startIndex = (currentPage - 1) * pageLimit;
        const paginatedBooks = result.slice(
            startIndex,
            startIndex + pageLimit
        );

        return res.status(200).json({
            page: currentPage,
            limit: pageLimit,
            totalBooks: result.length,
            totalPages: Math.ceil(result.length / pageLimit),
            books: paginatedBooks
        });
    }

    res.status(200).json(result);
});


app.get('/books/:id', (req, res) => {
    const book = books.find(
        book => book.id === req.params.id
    );

    if (!book) {
        return res.status(404).json({
            message: 'Book not found.'
        });
    }

    res.status(200).json(book);
});


app.post('/books', (req, res) => {
    const error = validateBook(req.body);

    if (error) {
        return res.status(400).json({
            message: error
        });
    }

    const newBook = {
        id: randomUUID(),
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        publishedYear: req.body.publishedYear,
        available: req.body.available === undefined
            ? true
            : req.body.available
    };

    books.push(newBook);

    res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {
    const book = books.find(
        book => book.id === req.params.id
    );

    if (!book) {
        return res.status(404).json({
            message: 'Book not found.'
        });
    }

    const error = validateBook(req.body);

    if (error) {
        return res.status(400).json({
            message: error
        });
    }

    book.title = req.body.title.trim();
    book.author = req.body.author.trim();
    book.category = req.body.category.trim();
    book.publishedYear = req.body.publishedYear;

    if (req.body.available !== undefined) {
        book.available = req.body.available;
    }

    res.status(200).json(book);
});


app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(
        book => book.id === req.params.id
    );

    if (bookIndex === -1) {
        return res.status(404).json({
            message: 'Book not found.'
        });
    }

    books.splice(bookIndex, 1);

    res.status(204).send();
});


app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            message: 'Invalid JSON format.'
        });
    }

    res.status(500).json({
        message: 'Internal server error.'
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
