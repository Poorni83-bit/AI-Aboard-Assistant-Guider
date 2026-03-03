const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes'); // your login/register routes

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ CORS Setup — allow frontend to send credentials (cookies, headers)
app.use(cors({
  origin: 'http://localhost:5178', // ⬅️ replace with your frontend URL
  credentials: true               // ⬅️ allow cookies and auth headers
}));

// Routes
app.use('/api/auth', authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("✅ MongoDB connected");
}).catch((err) => {
  console.log("❌ DB Connection Error:", err);
});

// Server Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
