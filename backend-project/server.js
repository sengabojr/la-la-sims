const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes'); // Import the routes
const protect = require('./middleware/authMiddleware'); // Import middleware
const statsRoutes = require('./routes/statsRoutes');
const stockRoutes = require('./routes/stockRoutes');
const partRoutes = require('./routes/partRoutes');

dotenv.config();
require('./config/db');

const app = express();

// 1. CORS Policy
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// 2. Body & Cookie Parsers
app.use(express.json());
app.use(cookieParser());
app.use('/api/stats', statsRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/stockin', require('./routes/stockInRoutes'));
app.use('/api/stockout', require('./routes/stockOutRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
// 3. Auth Verification Route (for the frontend ProtectRoute)
app.get('/api/test-protected', protect, (req, res) => {
    res.status(200).json({ authenticated: true, userId: req.userId });
});


app.use('/api/parts', partRoutes);
// 4. Auth Routes (Login/Logout)
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});