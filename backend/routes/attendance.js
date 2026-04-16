const express    = require('express');
const Attendance = require('../models/Attendance');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET attendance records with filters
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.student) filter.student = req.query.student;
    if (req.query.class)   filter.class   = req.query.class;
    if (req.query.date)    filter.date     = new Date(req.query.date);
    if (req.query.status)  filter.status   = req.query.status;

    // Students can only see their own
    if (req.user.role === 'student') filter.student = req.user._id;

    const records = await Attendance.find(filter)
      .populate('student', 'name rollNo')
      .populate('class', 'name')
      .sort('-date');
    res.json({ success: true, count: records.length, data: records });
  } catch (err) { next(err); }
});

// GET attendance stats for a student
router.get('/stats/:studentId', async (req, res, next) => {
  try {
    const total   = await Attendance.countDocuments({ student: req.params.studentId });
    const present = await Attendance.countDocuments({ student: req.params.studentId, status: 'present' });
    const absent  = await Attendance.countDocuments({ student: req.params.studentId, status: 'absent' });
    const late    = await Attendance.countDocuments({ student: req.params.studentId, status: 'late' });
    const rate    = total > 0 ? Math.round(((present + late * 0.5) / total) * 100) : 0;
    res.json({ success: true, data: { total, present, absent, late, rate } });
  } catch (err) { next(err); }
});

// POST mark attendance (bulk)
router.post('/bulk', authorize('admin','teacher'), async (req, res, next) => {
  try {
    const { records } = req.body; // Array of { student, class, date, status }
    const ops = records.map(r => ({
      updateOne: {
        filter: { student: r.student, class: r.class, date: new Date(r.date) },
        update: { $set: { status: r.status, markedBy: req.user._id } },
        upsert: true,
      }
    }));
    await Attendance.bulkWrite(ops);
    res.json({ success: true, message: `Attendance saved for ${records.length} students` });
  } catch (err) { next(err); }
});

// POST single attendance
router.post('/', authorize('admin','teacher'), async (req, res, next) => {
  try {
    req.body.markedBy = req.user._id;
    const record = await Attendance.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (err) { next(err); }
});

// PUT update attendance
router.put('/:id', authorize('admin','teacher'), async (req, res, next) => {
  try {
    const record = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
    res.json({ success: true, data: record });
  } catch (err) { next(err); }
});

module.exports = router;
