const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  message:    { type: String, required: true },
  type:       { type: String, enum: ['info','success','warning','error'], default: 'info' },
  recipients: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // empty = broadcast
  readBy:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  roles:      [{ type: String, enum: ['admin','teacher','student','parent'] }],
  sender:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  link:       { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);
