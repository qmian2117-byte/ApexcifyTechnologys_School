const express      = require('express');
const Notification = require('../models/Notification');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET notifications for current user
router.get('/', async (req, res, next) => {
  try {
    const notes = await Notification.find({
      $or: [
        { recipients: req.user._id },
        { roles: req.user.role },
        { recipients: { $size: 0 }, roles: { $size: 0 } }, // broadcast
      ]
    }).sort('-createdAt').limit(50);
    res.json({ success: true, count: notes.length, data: notes });
  } catch (err) { next(err); }
});

const sendEmail    = require('../utils/sendEmail');
const User         = require('../models/User');

// POST create notification (admin/teacher)
router.post('/', authorize('admin','teacher'), async (req, res, next) => {
  try {
    req.body.sender = req.user._id;
    const note = await Notification.create(req.body);
    res.status(201).json({ success: true, data: note });

    // Optional background email broadcasting
    if (req.body.sendEmail) {
      (async () => {
        try {
          const query = req.body.roles?.length ? { role: { $in: req.body.roles } } : {};
          const users = await User.find(query).select('email');
          for (let u of users) {
             await sendEmail({
               email: u.email,
               subject: `[EduManage]: ${note.title}`,
               message: note.message,
               html: `<div style="padding:20px; font-family:sans-serif; background:#f4f4f5; text-align:center;">
                        <h2>${note.title}</h2>
                        <p>${note.message}</p>
                        <hr/>
                        <small>EduManage Notification System</small>
                      </div>`
             });
          }
        } catch (mailErr) {
          console.error('Nodemailer background failure:', mailErr.message);
        }
      })();
    }
  } catch (err) { next(err); }
});

// PUT mark as read
router.put('/:id/read', async (req, res, next) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { $addToSet: { readBy: req.user._id } });
    res.json({ success: true, message: 'Marked as read' });
  } catch (err) { next(err); }
});

// DELETE notification
router.delete('/:id', authorize('admin'), async (req, res, next) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
