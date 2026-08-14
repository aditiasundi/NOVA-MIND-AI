const validator = require('validator');

exports.validateRegister = (req, res, next) => {
  const { name, email, password, college, department, semester } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (!validator.isEmail(email) || email.length > 254) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  // Max 72 chars prevents bcrypt CPU exhaustion DoS attack
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }
  if (name.length > 100 || (college && college.length > 100) || (department && department.length > 100) || (semester && semester.length > 50)) {
    return res.status(400).json({ error: 'Input fields exceed maximum allowed character limits' });
  }
  next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  if (!validator.isEmail(email) || email.length > 254) {
    return res.status(400).json({ error: 'Invalid email address' });
  }
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password exceeds maximum length' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  const { prompt, mode } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (prompt.length > 2000) {
    return res.status(400).json({ error: 'Chat prompt exceeds maximum length of 2000 characters' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};
