const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET /api/items - list all
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/items/:id - get one
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// POST /api/items - create
router.post('/', async (req, res) => {
  try {
    const { title, description, done } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const item = new Item({ title, description, done });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/items/:id - replace
router.put('/:id', async (req, res) => {
  try {
    const { title, description, done } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const item = await Item.findByIdAndUpdate(req.params.id, { title, description, done }, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// PATCH /api/items/:id - partial update
router.patch('/:id', async (req, res) => {
  try {
    const updates = req.body;
    const item = await Item.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// DELETE /api/items/:id
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
