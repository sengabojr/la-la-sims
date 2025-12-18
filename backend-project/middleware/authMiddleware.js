const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    try {
        const token = req.cookies.jwt;

        if (!token) {
            // Send 401, not 500
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_secret_key');
        req.userId = decoded.id;
        next();
    } catch (err) {
        // If token is invalid or expired
        return res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = protect;