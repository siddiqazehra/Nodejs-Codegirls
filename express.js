const express = require('express');
const app = express();
const port = 3000;

const books = [
    { id: 1, 
      title: "The Great Gatsby", 
      author: "F. Scott Fitzgerald",
      year: 1925 
    },
    { id: 2, 
      title: "The Road", 
      author: "Cormac McCarthy", 
      year: 2006 
    },
    { id: 3, 
      title: "Oryx and Crake", 
      author: "Margaret Atwood", 
      year: 2003 
    }
];

// 01 - List of all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// 02 - Search by author name OR book title (req.params)
app.get('/books/search/:author/:title', (req, res) => {
    const author = req.params.author.toLowerCase();
    const title = req.params.title.toLowerCase();

    const result = books.filter(b =>
        b.author.toLowerCase().includes(author) &&
        b.title.toLowerCase().includes(title)
    );

    res.status(200).json(result);
});

// 03 - Search books written between 2000 to 2010 
app.get('/books/year', (req, res) => {
    const result = books.filter(b => b.year >= 2000 && b.year <= 2010);
    res.status(200).json(result);
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});