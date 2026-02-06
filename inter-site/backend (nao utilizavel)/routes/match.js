const express = require('express');
const router = express.Router();
const Match = require('../models/Match');

router.get('/', async (req, res) => {
  const matches = await Match.find().sort({ date: -1 });
  res.json(matches);
});

router.post('/', async (req, res) => {
  const created = await Match.create(req.body);
  res.json(created);
});

router.put('/:id', async (req, res) => {
  const updated = await Match.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  await Match.findByIdAndDelete(req.params.id);
  res.json({ message: 'Partida removida com sucesso' });
});

module.exports = router;
