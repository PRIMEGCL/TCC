const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const newsRoutes = require('./routes/news');
const playerRoutes = require('./routes/player');
const matchRoutes = require('./routes/match');

const app = express();


app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/interdb')
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.log(err));


app.use('/api/news', newsRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/matches', matchRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
