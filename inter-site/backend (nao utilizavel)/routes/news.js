const express = require('express');
const router = express.Router();
const News = require('../models/News');

// LISTAR todas as notícias
router.get('/', async (req, res) => {
  const news = await News.find().sort({ date: -1 });
  res.json(news);
});

// CRIAR notícia
router.post('/', async (req, res) => {
  const created = await News.create(req.body);
  res.json(created);
});

// EDITAR notícia
router.put('/:id', async (req, res) => {
  const updated = await News.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// EXCLUIR notícia
router.delete('/:id', async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ message: 'Notícia removida com sucesso' });
});

module.exports = router;
