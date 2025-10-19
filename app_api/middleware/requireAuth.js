// app_api/middleware/requireAuth.js
// I verify the Bearer token and optionally enforce roles.

const jwt = require('jsonwebtoken');

module.exports = (roles = ['admin', 'user']) => {
  return (req, res, next) => {
    try {
      const auth = req.headers.authorization || '';
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
      if (!token) return res.status(401).json({ message: 'missing token' });

      const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_change_me');
      if (!roles.includes(payload.role)) return res.status(403).json({ message: 'forbidden' });

      req.user = payload;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'invalid token' });
    }
  };
};
