const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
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
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  const { prompt, mode, chatId } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (prompt.length > 4000) {
    return res.status(400).json({ error: 'Chat prompt exceeds maximum allowed length' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  if (chatId && !mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ error: 'Invalid chat ID format' });
  }
  next();
};

exports.validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params?.[paramName] || req.body?.[paramName];
    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: `Invalid ${paramName} format` });
    }
    next();
  };
};
