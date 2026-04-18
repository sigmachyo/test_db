const express = require('express');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

const app = express();

mongoose.connect('mongodb://localhost:27017/bulletin_board')
  .then(() => console.log('MongoDB подключена'))
  .catch(err => console.error('Ошибка MongoDB:', err));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Слишком много запросов, подождите' }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/api/', limiter);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/ads',  require('./routes/ads'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(3000, () => {
  console.log('http://localhost:3000');
});