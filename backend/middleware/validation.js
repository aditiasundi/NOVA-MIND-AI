const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department } = req.body;

  // Type-safety checks: reject if any are not strings
  if (
    (name !== undefined && typeof name !== 'string') ||
    (email !== undefined && typeof email !== 'string') ||
    (password !== undefined && typeof password !== 'string') ||
    (college !== undefined && typeof college !== 'string') ||
    (department !== undefined && typeof department !== 'string')
  ) {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  // Parameter trimming
  name = name.trim();
  email = email.trim();
  password = password.trim();

  // Reassign trimmed values to req.body
  req.body.name = name;
  req.body.email = email;
  req.body.password = password;

  if (college) {
    college = college.trim();
    req.body.college = college;
    if (college.length > 100) {
      return res.status(400).json({ error: 'College name is too long (maximum 100 characters)' });
    }
  }

  if (department) {
    department = department.trim();
    req.body.department = department;
    if (department.length > 100) {
      return res.status(400).json({ error: 'Department name is too long (maximum 100 characters)' });
    }
  }

  // Length constraints
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name is too long (maximum 100 characters)' });
  }
  if (password.length > 72) {
    // Bcrypt max length is 72 bytes. Long passwords can lead to Bcrypt CPU DoS.
    return res.status(400).json({ error: 'Password is too long (maximum 72 characters)' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6 })) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;

  // Type-safety checks: reject if any are not strings
  if (
    (email !== undefined && typeof email !== 'string') ||
    (password !== undefined && typeof password !== 'string')
  ) {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // Parameter trimming
  email = email.trim();
  password = password.trim();

  // Reassign trimmed values to req.body
  req.body.email = email;
  req.body.password = password;

  if (password.length > 72) {
    return res.status(400).json({ error: 'Password is too long (maximum 72 characters)' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode, chatId } = req.body;

  // Type-safety checks
  if (
    (prompt !== undefined && typeof prompt !== 'string') ||
    (mode !== undefined && typeof mode !== 'string') ||
    (chatId !== undefined && typeof chatId !== 'string')
  ) {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }

  // Parameter trimming
  prompt = prompt.trim();
  mode = mode.trim();
  req.body.prompt = prompt;
  req.body.mode = mode;

  // Input length constraint to prevent memory DoS on AI processing
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt is too long (maximum 1000 characters)' });
  }

  if (chatId) {
    chatId = chatId.trim();
    req.body.chatId = chatId;
    if (!mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({ error: 'Invalid Chat ID' });
    }
  }

  next();
};

exports.validateObjectId = (paramName = 'id', source = 'params') => {
  return (req, res, next) => {
    const value = source === 'params' ? req.params[paramName] : req.body[paramName];
    if (value) {
      if (typeof value !== 'string' || !mongoose.Types.ObjectId.isValid(value)) {
        return res.status(400).json({ error: `Invalid ${paramName}` });
      }
    }
    next();
  };
};
