const express = require('express');
const app = express();

// Set EJS as templating engine
app.set('view engine', 'ejs');

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, JS, images) from 'public' folder
app.use(express.static('public'));

let posts = []; // Array to store posts temporarily

// Route for home page
app.get('/', (req, res) => {
    res.render('index', { posts: posts });
});
// Show edit post form
app.get('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    res.render('edit', { post });
});

// Handle post update
app.post('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const { title, content } = req.body;
    const index = posts.findIndex(p => p.id === postId);
    posts[index] = { id: postId, title, content };
    res.redirect('/');
});

// Handle post delete
app.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

// Route to handle post submissions
app.post('/add', (req, res) => {
    const { title, content } = req.body;
    posts.push({ id: Date.now(), title: title, content: content });
    res.redirect('/');
});

// Start the server on port 3000
app.listen(3000, () => {
    console.log('Server started on http://localhost:3000');
});
