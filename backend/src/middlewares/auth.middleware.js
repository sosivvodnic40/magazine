const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'JWT_SECRET_KEY';

module.exports = (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: 'No authorization header' });

    const token = auth.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });

    req.user = jwt.verify(token, SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
