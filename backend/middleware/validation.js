const validator = require('validator');

// Security enhancement: Validate input lengths (DoS protection) and trim inputs safely
exports.validateRegister = (req, res, next) => {
  let { name, email, password, college, department, semester } = req.body;

  name = name ? validator.trim(name) : '';
  college = college ? validator.trim(college) : '';
  department = department ? validator.trim(department) : '';
  semester = semester ? validator.trim(semester) : '';

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address' });
  }
  if (!validator.isLength(password, { min: 6, max: 128 })) {
    return res.status(400).json({ error: 'Password must be between 6 and 128 characters' });
  }
  if (!validator.isLength(name, { min: 1, max: 50 })) {
    return res.status(400).json({ error: 'Name must be 50 characters or less' });
  }
  if (college && !validator.isLength(college, { max: 100 })) {
    return res.status(400).json({ error: 'College name must be 100 characters or less' });
  }
  if (department && !validator.isLength(department, { max: 100 })) {
    return res.status(400).json({ error: 'Department must be 100 characters or less' });
  }
  if (semester && !validator.isLength(semester, { max: 20 })) {
    return res.status(400).json({ error: 'Semester must be 20 characters or less' });
  }

  req.body.name = name;
  if (college) req.body.college = college;
  if (department) req.body.department = department;
  if (semester) req.body.semester = semester;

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
  if (!validator.isLength(password, { max: 128 })) {
    return res.status(400).json({ error: 'Invalid password format' });
  }
  next();
};

exports.validateChat = (req, res, next) => {
  const { prompt, mode } = req.body;
  if (!prompt || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Chat prompt cannot be empty' });
  }
  if (!validator.isLength(prompt, { max: 4000 })) {
    return res.status(400).json({ error: 'Chat prompt exceeds maximum length of 4000 characters' });
  }
  if (!mode) {
    return res.status(400).json({ error: 'AI mode is required' });
  }
  next();
};
