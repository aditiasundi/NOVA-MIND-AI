const validator = require('validator');

exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  name = name.trim();
  email = email.trim();

  if (name.length === 0 || name.length > 100) {
    return res.status(400).json({ error: 'Name must be between 1 and 100 characters' });
  }

  if (email.length > 100 || !validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }

  if (password.length < 6 || password.length > 128) {
    return res.status(400).json({ error: 'Password must be between 6 and 128 characters' });
  }

  if (college) {
    college = college.trim();
    if (college.length > 100) {
      return res.status(400).json({ error: 'College must be at most 100 characters' });
    }
  }

  if (department) {
    department = department.trim();
    if (department.length > 100) {
      return res.status(400).json({ error: 'Department must be at most 100 characters' });
    }
  }

  if (semester) {
    semester = semester.trim();
    if (semester.length > 20) {
      return res.status(400).json({ error: 'Semester must be at most 20 characters' });
    }
  }

  // Assign cleaned values back to req.body
  req.body.name = name;
  req.body.email = email;
  req.body.college = college;
  req.body.department = department;
  req.body.semester = semester;

  next();
};

exports.validateLogin = (req, res, next) => {
  let { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  email = email.trim();

  if (email.length > 100 || !validator.isEmail(email)) {
    return res.status(400).json({ error: 'Invalid email address' });
  }

  if (password.length > 128) {
    return res.status(400).json({ error: 'Password cannot exceed 128 characters' });
  }

  req.body.email = email;
  next();
};

exports.validateChat = (req, res, next) => {
  let { prompt, mode } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }

  prompt = prompt.trim();
  mode = mode.trim();

  if (prompt.length > 4000) {
    return res.status(400).json({ error: 'Chat prompt cannot exceed 4000 characters' });
  }

  if (mode.length > 50) {
    return res.status(400).json({ error: 'AI mode cannot exceed 50 characters' });
  }

  req.body.prompt = prompt;
  req.body.mode = mode;
  next();
};
