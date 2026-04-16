const express = require('express');
const Result  = require('../models/Result');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET results
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.exam)    filter.exam    = req.query.exam;
    if (req.user.role === 'student') filter.student = req.user._id;
    const results = await Result.find(filter)
      .populate('student','name rollNo class')
      .populate('exam','title subject totalMarks date type')
      .sort('-createdAt');
    res.json({ success: true, count: results.length, data: results });
  } catch (err) { next(err); }
});

// POST add result
router.post('/', authorize('admin','teacher'), async (req, res, next) => {
  try {
    req.body.gradedBy = req.user._id;
    const result = await Result.create(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) { next(err); }
});

// POST bulk results
router.post('/bulk', authorize('admin','teacher'), async (req, res, next) => {
  try {
    const results = req.body.results.map(r => ({ ...r, gradedBy: req.user._id }));
    const inserted = await Result.insertMany(results, { ordered: false });
    res.status(201).json({ success: true, count: inserted.length, data: inserted });
  } catch (err) { next(err); }
});

// PUT update result
router.put('/:id', authorize('admin','teacher'), async (req, res, next) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!result) return res.status(404).json({ success: false, message: 'Result not found' });
    res.json({ success: true, data: result });
  } catch (err) { next(err); }
});

// DELETE result
router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await Result.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Result deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
