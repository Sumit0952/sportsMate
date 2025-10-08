const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// GET /api/items - list items for authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/items/:id - get one (only owner)
router.get('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    if (item.owner && item.owner.toString() !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// POST /api/items - create
// require auth to create an item
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, done } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const item = new Item({ title, description, done, owner: req.userId });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/items/:id - replace
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, done } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    if (item.owner && item.owner.toString() !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    item.title = title; item.description = description; item.done = done;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// PATCH /api/items/:id - partial update
router.patch('/:id', auth, async (req, res) => {
  try {
    const updates = req.body;
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    if (item.owner && item.owner.toString() !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    Object.assign(item, updates);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
});

// DELETE /api/items/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    if (item.owner && item.owner.toString() !== req.userId) return res.status(403).json({ error: 'Forbidden' });
    await item.remove();
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
