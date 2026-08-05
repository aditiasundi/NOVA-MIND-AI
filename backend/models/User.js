const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  college: { type: String, default: 'Nova University' },
  department: { type: String, default: 'Computer Science' },
  semester: { type: String, default: '4' },
  totalChats: { type: Number, default: 0 },
  bookmarks: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
