const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
  title:      { type: String, required: true, trim: true },
  subject:    { type: String, required: true },
  class:      { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  fileURL:    { type: String, required: true },
  fileType:   { type: String, enum: ['PDF','DOCX','PPT','VIDEO','IMAGE','OTHER'], default: 'PDF' },
  fileSize:   { type: String, default: '' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  downloads:  { type: Number, default: 0 },
  description:{ type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Material', MaterialSchema);
