const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello From DSCE');
});

app.get('/will', (req, res) => {
  res.send('Hello World');
});

app.get('/ready', (req, res) => {
  res.send('Great! It works!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
