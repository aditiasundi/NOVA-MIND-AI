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
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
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
  if (!validator.isLength(password, { max: 72 })) {
    return res.status(400).json({ error: 'Password must not exceed 72 characters' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  const { prompt, mode, chatId } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt must not exceed 1000 characters' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  if (chatId && !mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ error: 'Invalid chat ID format' });
  }
  next();
};

exports.validateObjectIdParam = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params[paramName];
    if (id && !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: `Invalid ${paramName} format` });
    }
    next();
  };
};
