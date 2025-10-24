const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.header('x-auth-token') || req.header('authorization');
  if(!token) return res.status(401).json({ msg: 'No token, authorization denied' });
  try {
    const real = token.startsWith('Bearer ') ? token.slice(7) : token;
    const decoded = jwt.verify(real, process.env.JWT_SECRET || 'secret');
    req.user = decoded.user;
    next();
  } catch(err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
