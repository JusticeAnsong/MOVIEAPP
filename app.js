require('dotenv').config(); // 👈 add this at the top

const express = require('express');
const app = express();
const path = require('path');
const request = require('request');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

// ========================
// HOME
// ========================
app.get('/', (req, res) => {
  res.render('index');
});

// ========================
// MOVIE SEARCH
// ========================
app.get('/movies', (req, res) => {

  const query = req.query.search;

  if (!query) {
    return res.render('movie', {
      data: [],
      searchQuery: ''
    });
  }

  const apiKey = process.env.API_KEY; // 👈 changed
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${query}`;

  request(url, (error, response, body) => {

    if (error) {
      console.log("Request error:", error);
      return res.render('movie', { data: [], searchQuery: query });
    }

    try {
      const parsed = JSON.parse(body);

      res.render('movie', {
        data: parsed.results || [],
        searchQuery: query
      });

    } catch (err) {
      console.log("JSON parse error:", err);
      res.render('movie', { data: [], searchQuery: query });
    }

  });
});

// ========================
// SEARCH PAGE
// ========================
app.get('/search', (req, res) => {
  res.render('search');
});

// ========================
// PORT FIX (IMPORTANT)
// ========================
const PORT = process.env.PORT || 3000; // 👈 changed
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});