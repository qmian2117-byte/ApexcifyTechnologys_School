const express = require('express');
const Exam    = require('../models/Exam');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET all exams
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.class)  filter.class  = req.query.class;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.type)   filter.type   = req.query.type;
    const exams = await Exam.find(filter).populate('class','name').populate('createdBy','name').sort('date');
    res.json({ success: true, count: exams.length, data: exams });
  } catch (err) { next(err); }
});

// GET single exam
router.get('/:id', async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id).populate('class','name');
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
    res.json({ success: true, data: exam });
  } catch (err) { next(err); }
});

// POST create exam
router.post('/', authorize('admin','teacher'), async (req, res, next) => {
  try {
    req.body.createdBy = req.user._id;
    const exam = await Exam.create(req.body);
    res.status(201).json({ success: true, data: exam });
  } catch (err) { next(err); }
});

// PUT update exam
router.put('/:id', authorize('admin','teacher'), async (req, res, next) => {
  try {
    const exam = await Exam.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!exam) return res.status(404).json({ success: false, message: 'Exam not found' });
    res.json({ success: true, data: exam });
  } catch (err) { next(err); }
});

// DELETE exam
router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await Exam.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Exam deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
