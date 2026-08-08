const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  const { name, email, password, college, department, semester } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }
  if (!validator.isEmail(email) || email.length > 100) {
    return res.status(400).json({ error: 'Please enter a valid email address (max 100 characters)' });
  }
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }
  if (!validator.isLength(name.trim(), { min: 2, max: 100 })) {
    return res.status(400).json({ error: 'Name must be between 2 and 100 characters' });
  }
  if (college && (typeof college !== 'string' || college.length > 100)) {
    return res.status(400).json({ error: 'College must be a string of max 100 characters' });
  }
  if (department && (typeof department !== 'string' || department.length > 100)) {
    return res.status(400).json({ error: 'Department must be a string of max 100 characters' });
  }
  if (semester && (typeof semester !== 'string' || semester.length > 20)) {
    return res.status(400).json({ error: 'Semester must be a string of max 20 characters' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }
  if (!validator.isEmail(email) || email.length > 100) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Invalid password length' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  const { prompt, mode, chatId } = req.body;
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt must be a non-empty string' });
  }
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt exceeds limit of 1000 characters' });
  }
  if (!mode || typeof mode !== 'string' || mode.length > 50) {
    return res.status(400).json({ error: 'AI mode must be a string of max 50 characters' });
  }
  if (chatId && (typeof chatId !== 'string' || !mongoose.Types.ObjectId.isValid(chatId))) {
    return res.status(400).json({ error: 'Invalid chat ID format' });
  }
  next();
};

exports.validateId = (req, res, next) => {
  const id = req.params.id;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};
