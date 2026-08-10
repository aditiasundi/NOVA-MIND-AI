const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  name = req.body.name = String(name).trim();
  email = req.body.email = String(email).trim();
  password = req.body.password = String(password);
  if (college !== undefined) college = req.body.college = String(college).trim();
  if (department !== undefined) department = req.body.department = String(department).trim();

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6 })) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password must be 72 characters or less to prevent CPU exhaustion' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must be 100 characters or less' });
  }
  if (college && college.length > 100) {
    return res.status(400).json({ error: 'College must be 100 characters or less' });
  }
  if (department && department.length > 100) {
    return res.status(400).json({ error: 'Department must be 100 characters or less' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  email = req.body.email = String(email).trim();
  password = req.body.password = String(password);

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password must be 72 characters or less' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode } = req.body;
  if (!prompt || String(prompt).trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  prompt = req.body.prompt = String(prompt).trim();
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Prompt must be 1000 characters or less' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};

exports.validateId = (req, res, next) => {
  const { id } = req.params;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};
