/**
 * Census REST API Routes
 * ----------------------
 * Exposes CRUD endpoints consumed by the Angular frontend via CensusService.
 *
 * Endpoint map:
 *   GET    /api/census       -> Read   (list all records)
 *   GET    /api/census/:id   -> Read   (single record for edit form)
 *   POST   /api/census       -> Create (add new record)
 *   PUT    /api/census/:id   -> Update (modify existing record)
 *   DELETE /api/census/:id   -> Delete (remove record)
 */
const express = require('express');
const router = express.Router();
const Census = require('../models/census');

/**
 * READ - List all Census records.
 * Returns every field; the Angular list component displays only the required columns.
 */
router.get('/', async (req, res) => {
  try {
    const records = await Census.find().sort({ year: -1, censusTakerName: 1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: 'Failed to retrieve census records.', error: err.message });
  }
});

/**
 * READ - Get one Census record by MongoDB _id (used by the edit form).
 */
router.get('/:id', async (req, res) => {
  try {
    const record = await Census.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ message: 'Census record not found.' });
    }
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: 'Failed to retrieve census record.', error: err.message });
  }
});

/**
 * CREATE - Add a new Census record from the request body.
 */
router.post('/', async (req, res) => {
  try {
    const record = new Census(req.body);
    const saved = await record.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create census record.', error: err.message });
  }
});

/**
 * UPDATE - Replace fields on an existing Census record.
 */
router.put('/:id', async (req, res) => {
  try {
    const updated = await Census.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Census record not found.' });
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update census record.', error: err.message });
  }
});

/**
 * DELETE - Remove a Census record permanently.
 */
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Census.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Census record not found.' });
    }
    res.json({ message: 'Census record deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete census record.', error: err.message });
  }
});

module.exports = router;
