const validator = require('validator');

const ALLOWED_MODES = [
  'Study Mode',
  'Coding Assistant',
  'DSA Helper',
  'Resume Reviewer',
  'Quiz Generator',
  'Notes Generator',
  'Assignment Helper',
  'Viva Preparation',
];

exports.validateRegister = (req, res, next) => {
  let { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  name = typeof name === 'string' ? name.trim() : '';
  email = typeof email === 'string' ? email.trim() : '';
  if (!name || name.length > 50) {
    return res.status(400).json({ error: 'Name must be between 1 and 50 characters' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6, max: 128 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 128 characters' });
  }
  req.body.name = name;
  req.body.email = validator.normalizeEmail(email) || email;
  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  email = typeof email === 'string' ? email.trim() : '';
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (typeof password === 'string' && password.length > 128) {
    return res.status(400).json({ error: 'Invalid password format' });
  }
  req.body.email = validator.normalizeEmail(email) || email;
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode, chatId } = req.body;
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  prompt = prompt.trim();
  if (prompt.length > 4000) {
    return res.status(400).json({ error: 'Chat prompt exceeds maximum length of 4000 characters' });
  }
  if (!mode || !ALLOWED_MODES.includes(mode)) {
    return res.status(400).json({ error: 'Invalid or missing AI mode' });
  }
  if (chatId && !validator.isMongoId(String(chatId))) {
    return res.status(400).json({ error: 'Invalid chat ID format' });
  }
  req.body.prompt = prompt;
  next();
};
