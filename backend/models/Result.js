const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  student:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  exam:       { type: mongoose.Schema.Types.ObjectId, ref: 'Exam', required: true },
  marks:      { type: Number, required: true },
  totalMarks: { type: Number, required: true },
  grade:      { type: String },
  percentage: { type: Number },
  remarks:    { type: String, default: '' },
  gradedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Auto-compute grade and percentage
ResultSchema.pre('save', function () {
  this.percentage = Math.round((this.marks / this.totalMarks) * 100);
  const p = this.percentage;
  if (p >= 95) this.grade = 'A+';
  else if (p >= 90) this.grade = 'A';
  else if (p >= 85) this.grade = 'A-';
  else if (p >= 80) this.grade = 'B+';
  else if (p >= 75) this.grade = 'B';
  else if (p >= 70) this.grade = 'B-';
  else if (p >= 65) this.grade = 'C+';
  else if (p >= 60) this.grade = 'C';
  else if (p >= 50) this.grade = 'D';
  else this.grade = 'F';
});

ResultSchema.index({ student: 1, exam: 1 }, { unique: true });

module.exports = mongoose.model('Result', ResultSchema);
