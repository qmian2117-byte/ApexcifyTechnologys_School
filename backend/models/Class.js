const mongoose = require('mongoose');

const ClassSchema = new mongoose.Schema({
  name:     { type: String, required: true, unique: true, trim: true },
  grade:    { type: String, required: true },
  section:  { type: String, required: true },
  teacher:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  subjects: [{ type: String }],
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('Class', ClassSchema);
