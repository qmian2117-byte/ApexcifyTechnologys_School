const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  subject:     { type: String, required: true },
  class:       { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  date:        { type: Date, required: true },
  totalMarks:  { type: Number, required: true, default: 100 },
  duration:    { type: Number, default: 180 }, // minutes
  type:        { type: String, enum: ['quiz','test','midterm','final','assignment'], default: 'test' },
  status:      { type: String, enum: ['upcoming','ongoing','completed'], default: 'upcoming' },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  instructions:{ type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Exam', ExamSchema);
