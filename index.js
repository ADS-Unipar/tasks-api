const express = require('express');
const db = require('./db');
const app = express();
const PORT = 3000;

app.use(express.json());

db.sync();

app.get('/', (req, res) => {
  res.send({ message: 'Hello World!' });
});

app.use('/tasks', require('./routes/tasks.routes'));

app.listen(PORT, () => {
  console.log(` http://localhost:${PORT}`);
});
