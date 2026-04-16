const express  = require('express');
const Class    = require('../models/Class');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET all classes
router.get('/', async (req, res, next) => {
  try {
    const classes = await Class.find()
      .populate('teacher', 'name subject')
      .populate('students', 'name rollNo')
      .sort('name');
    res.json({ success: true, count: classes.length, data: classes });
  } catch (err) { next(err); }
});

// GET single class
router.get('/:id', async (req, res, next) => {
  try {
    const cls = await Class.findById(req.params.id)
      .populate('teacher', 'name email subject')
      .populate('students', 'name rollNo email');
    if (!cls) return res.status(404).json({ success: false, message: 'Class not found' });
    res.json({ success: true, data: cls });
  } catch (err) { next(err); }
});

// POST create class
router.post('/', authorize('admin'), async (req, res, next) => {
  try {
    const cls = await Class.create(req.body);
    res.status(201).json({ success: true, data: cls });
  } catch (err) { next(err); }
});

// PUT update class
router.put('/:id', authorize('admin'), async (req, res, next) => {
  try {
    const cls = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!cls) return res.status(404).json({ success: false, message: 'Class not found' });
    res.json({ success: true, data: cls });
  } catch (err) { next(err); }
});

// DELETE class
router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Class deleted' });
  } catch (err) { next(err); }
});

// POST add student to class
router.post('/:id/students', authorize('admin'), async (req, res, next) => {
  try {
    const cls = await Class.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { students: req.body.studentId } },
      { new: true }
    );
    res.json({ success: true, data: cls });
  } catch (err) { next(err); }
});

module.exports = router;
