const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const SECRET = 'myjwtsecret123';

router.post('/register', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({ message: 'Пользователь создан', username: user.username });
  } catch (e) {
    res.status(400).json({ error: 'Имя занято или ошибка данных' });
  }
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user || !(await user.comparePassword(req.body.password)))
    return res.status(401).json({ error: 'Неверные данные' });
  const token = jwt.sign({ id: user._id, username: user.username }, SECRET, { expiresIn: '2h' });
  res.json({ token });
});

module.exports = router;