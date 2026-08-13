const validator = require('validator');
const mongoose = require('mongoose');

const ensureString = (val) => {
  return typeof val === 'string' ? val.trim() : '';
};

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  name = ensureString(name);
  email = ensureString(email);
  password = ensureString(password);
  college = req.body.college !== undefined ? ensureString(req.body.college) : 'Nova University';
  department = req.body.department !== undefined ? ensureString(req.body.department) : 'Computer Science';
  semester = req.body.semester !== undefined ? ensureString(req.body.semester) : '4';

  // Assign cleaned values back to req.body
  req.body.name = name;
  req.body.email = email;
  req.body.password = password;
  req.body.college = college;
  req.body.department = department;
  req.body.semester = semester;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must not exceed 100 characters' });
  }
  if (college.length > 100) {
    return res.status(400).json({ error: 'College must not exceed 100 characters' });
  }
  if (department.length > 100) {
    return res.status(400).json({ error: 'Department must not exceed 100 characters' });
  }
  if (semester.length > 20) {
    return res.status(400).json({ error: 'Semester must not exceed 20 characters' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;

  email = ensureString(email);
  password = ensureString(password);

  req.body.email = email;
  req.body.password = password;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password is too long' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode } = req.body;

  prompt = ensureString(prompt);
  mode = ensureString(mode);

  req.body.prompt = prompt;
  req.body.mode = mode;

  if (!prompt || prompt.length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Prompt must not exceed 1000 characters' });
  }
  next();
};

exports.validateId = (req, res, next) => {
  const id = req.params.id || req.body.chatId;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};
