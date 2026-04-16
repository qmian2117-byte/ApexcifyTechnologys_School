const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name:     { type: String, required: [true, 'Name is required'], trim: true },
  email:    { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
  password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },
  role:     { type: String, enum: ['admin', 'teacher', 'student', 'parent'], required: true },
  phone:    { type: String, default: '' },
  avatar:   { type: String, default: '' },
  // Teacher specific
  subject:  { type: String, default: '' },
  experience: { type: String, default: '' },
  // Student specific
  class:    { type: String, default: '' },
  rollNo:   { type: String, default: '' },
  // Parent specific
  childName:  { type: String, default: '' },
  childClass: { type: String, default: '' },
  status:   { type: String, enum: ['active','inactive'], default: 'active' },
  lastLogin: { type: Date },
}, { timestamps: true });

// Hash password before saving
UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
