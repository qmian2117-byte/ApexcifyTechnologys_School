const express   = require('express');
const Material  = require('../models/Material');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

// GET all materials
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.subject) filter.subject = req.query.subject;
    if (req.query.class)   filter.class   = req.query.class;
    const materials = await Material.find(filter)
      .populate('uploadedBy', 'name')
      .populate('class', 'name')
      .sort('-createdAt');
    res.json({ success: true, count: materials.length, data: materials });
  } catch (err) { next(err); }
});

const { upload } = require('../config/cloudinary');

// POST upload material
router.post('/', authorize('admin','teacher'), upload.single('file'), async (req, res, next) => {
  try {
    req.body.uploadedBy = req.user._id;
    if (req.file) {
      req.body.fileURL = req.file.path; // Cloudinary automatically hosts it and gives back url
      req.body.fileSize = (req.file.size / 1024 / 1024).toFixed(2) + ' MB';
      
      // Attempt to automatically derive simple filetype
      const type = req.file.mimetype;
      if (type.includes('pdf')) req.body.fileType = 'PDF';
      else if (type.includes('word') || type.includes('document')) req.body.fileType = 'DOCX';
      else if (type.includes('video')) req.body.fileType = 'VIDEO';
      else if (type.includes('image')) req.body.fileType = 'IMAGE';
      else req.body.fileType = 'OTHER';
    }
    const material = await Material.create(req.body);
    res.status(201).json({ success: true, data: material });
  } catch (err) { next(err); }
});

// PUT increment download count
router.put('/:id/download', async (req, res, next) => {
  try {
    await Material.findByIdAndUpdate(req.params.id, { $inc: { downloads: 1 } });
    res.json({ success: true });
  } catch (err) { next(err); }
});

// DELETE material
router.delete('/:id', authorize('admin','teacher'), async (req, res, next) => {
  try {
    await Material.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Material deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
