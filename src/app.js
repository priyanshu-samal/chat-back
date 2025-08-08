// src/app.js

const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
})

module.exports = app; // ✅ correct spelling
