const express = require('express');
const router = express.Router();
const Food = require('../models/Food');

// GET /api/foods - list foods (sample)
router.get('/foods', async (req, res) => {
  try {
    const docs = await Food.find().limit(100);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/foods/bulk - insert many documents
router.post('/foods/bulk', async (req, res) => {
  const docs = req.body;
  console.log('Received bulk insert request. docs length:', Array.isArray(docs) ? docs.length : 'not-array');
  if (!Array.isArray(docs)) {
    console.log('Invalid body: not an array');
    return res.status(400).json({ error: 'Request body must be an array of documents' });
  }

  if (docs.length === 0) {
    console.log('Empty array provided');
    return res.status(400).json({ error: 'Empty array provided' });
  }

  // Basic validation: ensure required fields exist
  const invalid = docs.find(d => typeof d.name !== 'string' || typeof d.price !== 'number');
  if (invalid) {
    console.log('Validation failed for an item:', invalid);
    return res.status(400).json({ error: 'Each document must have `name` (string) and `price` (number)' });
  }

  try {
    const inserted = await Food.insertMany(docs, { ordered: false });
    console.log('Inserted', inserted.length, 'documents');
    res.json({ insertedCount: inserted.length, inserted });
  } catch (err) {
    console.error('InsertMany error:', err.message || err);
    // Return partial info if some inserted
    if (err.insertedDocs) {
      return res.status(207).json({ message: 'Partial success', insertedCount: err.insertedDocs.length, error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
});

// POST /api/foods - single insert
router.post('/foods', async (req, res) => {
  const { name, price } = req.body;
  if (typeof name !== 'string' || !Number.isFinite(price)) {
    console.log('Invalid single insert payload', req.body);
    return res.status(400).json({ error: 'Invalid payload — need name (string) and price (number)' });
  }

  try {
    const doc = await Food.create({ name, price });
    console.log('Created single food', doc._id);
    res.status(201).location(`/api/foods/${doc._id}`).json(doc);
  } catch (err) {
    console.error('Create error:', err.message || err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
