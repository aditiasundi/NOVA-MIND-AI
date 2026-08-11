const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  // Trim fields if they are strings
  if (typeof req.body.name === 'string') req.body.name = req.body.name.trim();
  if (typeof req.body.email === 'string') req.body.email = req.body.email.trim();
  if (typeof req.body.college === 'string') req.body.college = req.body.college.trim();
  if (typeof req.body.department === 'string') req.body.department = req.body.department.trim();

  const { name, email, password, college, department } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name cannot exceed 100 characters' });
  }
  if (college && (typeof college !== 'string' || college.length > 100)) {
    return res.status(400).json({ error: 'College cannot exceed 100 characters' });
  }
  if (department && (typeof department !== 'string' || department.length > 100)) {
    return res.status(400).json({ error: 'Department cannot exceed 100 characters' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  if (typeof req.body.email === 'string') req.body.email = req.body.email.trim();

  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password cannot exceed 72 characters' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  if (typeof req.body.prompt === 'string') req.body.prompt = req.body.prompt.trim();

  const { prompt, mode } = req.body;
  if (!prompt || typeof prompt !== 'string' || prompt.length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt cannot exceed 1000 characters' });
  }
  if (!mode || typeof mode !== 'string') {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};

exports.validateId = (req, res, next) => {
  // Validate req.params.id if it exists
  if (req.params.id && !mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  // Validate req.body.chatId if it exists
  if (req.body.chatId && !mongoose.Types.ObjectId.isValid(req.body.chatId)) {
    return res.status(400).json({ error: 'Invalid Chat ID format' });
  }
  next();
};
