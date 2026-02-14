const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let favorites = []; // simple in-memory storage

app.get('/favorites', (req, res) => {
  res.json(favorites);
});

app.post('/favorites', (req, res) => {
  const movie = req.body;
  if (!favorites.find(f => f.id === movie.id)) {
    favorites.push(movie);
  }
  res.json(favorites);
});

app.delete('/favorites/:id', (req, res) => {
  const { id } = req.params;
  favorites = favorites.filter(f => f.id !== parseInt(id));
  res.json(favorites);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
