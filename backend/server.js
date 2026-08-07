const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const bookmarkRoutes = require('./routes/bookmark');

dotenv.config();

const app = express();
// Trust proxy (1 hop) to correctly extract client IP in containerized/reverse-proxied deployments
app.set('trust proxy', 1);

const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('tiny'));

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use('/auth', authRoutes);
app.use('/profile', require('./routes/profile'));
app.use('/chat', chatRoutes);
app.use('/bookmark', bookmarkRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'NovaMind AI backend is running' });
});

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
