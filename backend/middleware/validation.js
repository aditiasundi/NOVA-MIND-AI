const validator = require('validator');
const mongoose = require('mongoose');

exports.validateId = (req, res, next) => {
  const id = req.params.id;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  if (name) req.body.name = name = name.trim();
  if (email) req.body.email = email = email.trim();
  if (password) req.body.password = password = password.trim();
  if (college) req.body.college = college = college.trim();
  if (department) req.body.department = department = department.trim();
  if (semester) req.body.semester = semester = semester.trim();

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must be at most 100 characters' });
  }
  if (college && college.length > 100) {
    return res.status(400).json({ error: 'College must be at most 100 characters' });
  }
  if (department && department.length > 100) {
    return res.status(400).json({ error: 'Department must be at most 100 characters' });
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
  let { email, password } = req.body;

  if (email) req.body.email = email = email.trim();
  if (password) req.body.password = password = password.trim();

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password must be at most 72 characters' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode } = req.body;

  if (prompt) req.body.prompt = prompt = prompt.trim();

  if (!prompt || prompt.length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt must be at most 1000 characters' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};
