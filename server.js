const path = require('path');
const express = require('express');
const bmiRoutes = require('./routes/bmi');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine (server-side HTML rendering)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware: parse HTML form bodies and JSON bodies, serve static files
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', bmiRoutes);

// 404 handler (no route matched)
app.use((req, res) => {
  res.status(404).send('404 - Page not found');
});

// Error handler (4 arguments = Express error middleware)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('500 - Something went wrong on the server');
});

// Start listening only when run directly (so tests can import the app)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`BMI calculator is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
