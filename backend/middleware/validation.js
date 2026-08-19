const mongoose = require('mongoose');
const validator = require('validator');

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
  const { prompt, mode } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};

exports.validateObjectId = (paramNames = ['id']) => {
  return (req, res, next) => {
    for (const param of paramNames) {
      const id = req.params[param] || req.body[param];
      if (id && !mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: `Invalid ${param}` });
      }
    }
    next();
  };
};
