const validator = require('validator');
const mongoose = require('mongoose');

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  // Trim string parameters if they are strings
  if (typeof name === 'string') name = req.body.name = name.trim();
  if (typeof email === 'string') email = req.body.email = email.trim();
  if (typeof college === 'string') college = req.body.college = college.trim();
  if (typeof department === 'string') department = req.body.department = department.trim();
  if (typeof semester === 'string') semester = req.body.semester = semester.trim();

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  // Type-safety check
  if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }

  // Bcrypt DoS protection & password strength check
  if (password.length < 6 || password.length > 72) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }

  // Length constraints
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name must not exceed 100 characters' });
  }
  if (college && college.length > 100) {
    return res.status(400).json({ error: 'College must not exceed 100 characters' });
  }
  if (department && department.length > 100) {
    return res.status(400).json({ error: 'Department must not exceed 100 characters' });
  }

  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;

  if (typeof email === 'string') email = req.body.email = email.trim();

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  // Bcrypt DoS protection on login as well
  if (password.length > 72) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }

  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode, chatId } = req.body;

  if (typeof prompt === 'string') prompt = req.body.prompt = prompt.trim();
  if (typeof mode === 'string') mode = req.body.mode = mode.trim();
  if (typeof chatId === 'string') chatId = req.body.chatId = chatId.trim();

  if (!prompt || prompt.length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }

  if (typeof prompt !== 'string' || (mode && typeof mode !== 'string')) {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }

  // Input length limits
  if (prompt.length > 1000) {
    return res.status(400).json({ error: 'Prompt must not exceed 1000 characters' });
  }

  // ObjectId validation for chatId if provided in body
  if (chatId) {
    if (typeof chatId !== 'string' || !mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({ error: 'Invalid chat ID' });
    }
  }

  next();
};

exports.validateBookmark = (req, res, next) => {
  let { chatId, content } = req.body;

  if (typeof chatId === 'string') chatId = req.body.chatId = chatId.trim();
  if (typeof content === 'string') content = req.body.content = content.trim();

  if (!chatId || !content) {
    return res.status(400).json({ error: 'Chat ID and content are required' });
  }

  if (typeof chatId !== 'string' || typeof content !== 'string') {
    return res.status(400).json({ error: 'Invalid input types' });
  }

  if (!mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ error: 'Invalid chat ID' });
  }

  next();
};

exports.validateIdParam = (req, res, next) => {
  const { id } = req.params;
  if (!id || typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};
