const express       = require('express');
const cors          = require('cors');
const morgan        = require('morgan');
const helmet        = require('helmet');
const dotenv        = require('dotenv');
const connectDB     = require('./config/db');
const errorHandler  = require('./middleware/error');

dotenv.config();
connectDB();

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(cors({
  origin: function (origin, callback) {
    callback(null, true);
  },
  credentials: true,
}));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Dev logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Static files (uploads)
app.use('/uploads', express.static('uploads'));

// ===== API Routes =====
app.use('/api/auth',          require('./routes/auth'));
app.use('/api/users',         require('./routes/users'));
app.use('/api/classes',       require('./routes/classes'));
app.use('/api/attendance',    require('./routes/attendance'));
app.use('/api/exams',         require('./routes/exams'));
app.use('/api/results',       require('./routes/results'));
app.use('/api/fees',          require('./routes/fees'));
app.use('/api/materials',     require('./routes/materials'));
app.use('/api/notifications', require('./routes/notifications'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'EduManage API is running ✅', timestamp: new Date().toISOString() });
});

// 404 fallback — Express 5 compatible (no wildcard *)
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`🚀 EduManage API running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

module.exports = app;
