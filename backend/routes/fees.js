const express = require('express');
const Fee     = require('../models/Fee');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET fees
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.status)  filter.status  = req.query.status;
    if (req.user.role === 'student' || req.user.role === 'parent') filter.student = req.user._id;
    const fees = await Fee.find(filter).populate('student','name class rollNo').sort('-createdAt');
    res.json({ success: true, count: fees.length, data: fees });
  } catch (err) { next(err); }
});

// GET fee summary stats (admin)
router.get('/stats', authorize('admin'), async (req, res, next) => {
  try {
    const totalCollected = await Fee.aggregate([
      { $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$paid' } } }
    ]);
    const totalPending = await Fee.aggregate([
      { $match: { status: { $in: ['unpaid','partial','overdue'] } } }, { $group: { _id: null, total: { $sum: '$due' } } }
    ]);
    const overdue = await Fee.countDocuments({ status: 'overdue' });
    res.json({ success: true, data: {
      collected: totalCollected[0]?.total || 0,
      pending:   totalPending[0]?.total   || 0,
      overdue,
    }});
  } catch (err) { next(err); }
});

// POST create fee record
router.post('/', authorize('admin'), async (req, res, next) => {
  try {
    req.body.createdBy = req.user._id;
    const fee = await Fee.create(req.body);
    res.status(201).json({ success: true, data: fee });
  } catch (err) { next(err); }
});

// PUT update fee (mark paid, partial etc.)
router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!fee) return res.status(404).json({ success: false, message: 'Fee record not found' });
    res.json({ success: true, data: fee });
  } catch (err) { next(err); }
});

// DELETE fee record
router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await Fee.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Fee record deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
