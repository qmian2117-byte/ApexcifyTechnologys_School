const mongoose = require('mongoose');

const FeeSchema = new mongoose.Schema({
  student:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type:     { type: String, enum: ['Tuition','Library Fee','Lab Fee','Transport','Sports','Other'], required: true },
  amount:   { type: Number, required: true },
  paid:     { type: Number, default: 0 },
  due:      { type: Number },
  month:    { type: String, required: true },
  dueDate:  { type: Date, required: true },
  status:   { type: String, enum: ['paid','unpaid','partial','overdue'], default: 'unpaid' },
  paidDate: { type: Date },
  invoice:  { type: String, default: '' },
  notes:    { type: String, default: '' },
  createdBy:{ type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Auto-compute status and due
FeeSchema.pre('save', function () {
  this.due = this.amount - this.paid;
  if (this.paid >= this.amount) this.status = 'paid';
  else if (this.paid > 0) this.status = 'partial';
  else if (new Date() > this.dueDate) this.status = 'overdue';
  else this.status = 'unpaid';
  if (this.status === 'paid') this.paidDate = new Date();
});

module.exports = mongoose.model('Fee', FeeSchema);
