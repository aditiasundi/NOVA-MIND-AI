const validator = require('validator');
const mongoose = require('mongoose');

// Middleware to validate MongoDB ObjectId from request parameters
exports.validateObjectId = (req, res, next) => {
  const id = req.params.id;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  // Type-safety checks to prevent unexpected parameter injection (like arrays/objects)
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  name = name.trim();
  email = email.trim();

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  // Max length 72 to prevent bcrypt CPU Denial of Service (DoS) attacks
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must not exceed 100 characters' });
  }

  // Type-safety and length checks for optional fields
  if (college !== undefined) {
    if (typeof college !== 'string') return res.status(400).json({ error: 'Invalid college format' });
    if (college.length > 100) return res.status(400).json({ error: 'College must not exceed 100 characters' });
  }
  if (department !== undefined) {
    if (typeof department !== 'string') return res.status(400).json({ error: 'Invalid department format' });
    if (department.length > 100) return res.status(400).json({ error: 'Department must not exceed 100 characters' });
  }
  if (semester !== undefined) {
    if (typeof semester !== 'string') return res.status(400).json({ error: 'Invalid semester format' });
    if (semester.length > 100) return res.status(400).json({ error: 'Semester must not exceed 100 characters' });
  }

  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  email = email.trim();

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode, chatId } = req.body;

  if (typeof prompt !== 'string' || typeof mode !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  prompt = prompt.trim();

  if (!prompt) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  // Max length 1000 to mitigate prompt injection risks and heavy server resource consumption
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt must not exceed 1000 characters' });
  }

  // Optional conversation/chat ID validation
  if (chatId !== undefined) {
    if (typeof chatId !== 'string' || !mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({ error: 'Invalid Chat ID format' });
    }
  }

  next();
};
