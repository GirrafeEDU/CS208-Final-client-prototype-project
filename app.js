const express = require('express');
const path = require('path');
const { dbMiddleware } = require('./bin/db');

const indexRouter = require('./routes/index');

const app = express();

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve static CSS, JavaScript, images, and HTML
app.use(express.static(path.join(__dirname, 'public')));

// Serve HTML pages
app.use(express.static(path.join(__dirname, 'public', 'pages')));

// Database middleware
app.use(dbMiddleware);

// Register routes
app.use('/', indexRouter);

// Catch 404 errors
app.use(function(req, res) {
    res.status(404).send('Page not found.');
});

// General error handler
app.use(function(err, req, res, next) {
    console.error(err);

    res.status(err.status || 500).send(
        'Something went wrong. Please try again later.'
    );
});

module.exports = app;