const router = require('express').Router();
const Ad = require('../models/Ad');
const authMiddleware = require('../middleware/auth');

router.get('/', async (req, res) => {
  const { page = 1, limit = 10, category } = req.query;
  const filter = category ? { category } : {};
  const ads = await Ad.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  const total = await Ad.countDocuments(filter);
  res.json({ ads, total, page: Number(page) });
});

router.get('/:id', async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  if (!ad) return res.status(404).json({ error: 'Не найдено' });
  res.json(ad);
});

router.get('/search/query', async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Укажи параметр q' });
  const ads = await Ad.find({ $text: { $search: q } });
  res.json(ads);
});

router.post('/', authMiddleware, async (req, res) => {
  const ad = await Ad.create({ ...req.body, author: req.user.username });
  res.status(201).json(ad);
});

router.put('/:id', authMiddleware, async (req, res) => {
  const ad = await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!ad) return res.status(404).json({ error: 'Не найдено' });
  res.json(ad);
});

router.delete('/:id', authMiddleware, async (req, res) => {
  await Ad.findByIdAndDelete(req.params.id);
  res.json({ message: 'Удалено' });
});

router.get('/meta/categories', async (req, res) => {
  const categories = await Ad.distinct('category');
  res.json(categories);
});

module.exports = router;