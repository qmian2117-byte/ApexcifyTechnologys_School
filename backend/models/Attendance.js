const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  class:   { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  date:    { type: Date, required: true },
  status:  { type: String, enum: ['present','absent','late','excused'], required: true },
  markedBy:{ type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  note:    { type: String, default: '' },
}, { timestamps: true });

AttendanceSchema.index({ student: 1, date: 1, class: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', AttendanceSchema);
