const express = require('express');
const router = express.Router();
const Player = require('../models/Player');

router.get('/', async (req, res) => {
  const players = await Player.find();
  res.json(players);
});


router.post('/', async (req, res) => {
  const created = await Player.create(req.body);
  res.json(created);
});
router.put('/:id', async (req, res) => {
  const updated = await Player.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});
router.delete('/:id', async (req, res) => {
  await Player.findByIdAndDelete(req.params.id);
  res.json({ message: 'Jogador removido com sucesso' });
});

module.exports = router;
