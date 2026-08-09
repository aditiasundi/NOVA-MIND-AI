const mongoose = require('mongoose');
const validator = require('validator');

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  // Trim and limit name to prevent memory/storage exhaustion
  name = typeof name === 'string' ? name.trim() : '';
  if (!name) {
    return res.status(400).json({ error: 'Name cannot be empty' });
  }
  if (name.length > 100) {
    return res.status(400).json({ error: 'Name cannot exceed 100 characters' });
  }
  req.body.name = name;

  // Normalize/validate email
  email = typeof email === 'string' ? email.trim() : '';
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  req.body.email = email;

  // Limit password length to prevent bcrypt hashing CPU exhaustion/DoS
  if (!validator.isLength(password, { min: 6, max: 72 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 72 characters' });
  }

  // Trim and limit optional fields to prevent storage exhaustion or parameter pollution
  if (college) {
    college = typeof college === 'string' ? college.trim() : '';
    if (college.length > 100) {
      return res.status(400).json({ error: 'College cannot exceed 100 characters' });
    }
    req.body.college = college;
  }

  if (department) {
    department = typeof department === 'string' ? department.trim() : '';
    if (department.length > 100) {
      return res.status(400).json({ error: 'Department cannot exceed 100 characters' });
    }
    req.body.department = department;
  }

  if (semester) {
    semester = typeof semester === 'string' ? semester.trim() : '';
    if (semester.length > 10) {
      return res.status(400).json({ error: 'Semester cannot exceed 10 characters' });
    }
    req.body.semester = semester;
  }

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
  req.body.email = email;

  // Prevent bcrypt DoS on login as well
  if (password.length > 72) {
    return res.status(400).json({ error: 'Password cannot exceed 72 characters' });
  }

  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode, chatId } = req.body;

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }

  req.body.prompt = prompt.trim();
  if (req.body.prompt.length > 1000) {
    return res.status(400).json({ error: 'Chat prompt cannot exceed 1000 characters' });
  }

  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }

  // Validate chatId if provided to prevent CastError crashes in Mongo
  if (chatId && !mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ error: 'Invalid Chat ID format' });
  }

  next();
};

exports.validateId = (req, res, next) => {
  const id = req.params.id;
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

exports.validateBookmark = (req, res, next) => {
  const { chatId, content } = req.body;

  if (!chatId || !content) {
    return res.status(400).json({ error: 'Chat ID and content are required' });
  }

  if (!mongoose.Types.ObjectId.isValid(chatId)) {
    return res.status(400).json({ error: 'Invalid Chat ID format' });
  }

  if (typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({ error: 'Bookmark content cannot be empty' });
  }

  next();
};
