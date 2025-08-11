const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books = [
    { id: 1, title: 'novels', author: 'jon' },
    { id: 2, title: 'comic', author: 'sam' },
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.post("/books", (req, res) => {
    console.log("POST /books body:", req.body);
    const newBook = req.body;
    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    console.log("PUT request received for /books/:id");
    console.log("Params:", req.params);
    console.log("Body:", req.body);

    const bookId = parseInt(req.params.id); 
    const { title, author } = req.body;

    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex !== -1) {
        
        books[bookIndex].title = title || books[bookIndex].title;
        books[bookIndex].author = author || books[bookIndex].author;

        console.log("Book updated:", books[bookIndex]);
        res.json(books[bookIndex]);
    } else {
        
        res.status(404).json({ error: "Book not found" });
    }
});


app.delete('/books/:id', (req, res) => {
    console.log("DELETE request for id:", req.params.id);
    const id = parseInt(req.params.id);
    books = books.filter(book => book.id !== id);
    res.json({ message: 'Book deleted successfully' });
});

app.listen(port, () => {
    console.log(`server is running  at http://localhost:${port}`);
});
