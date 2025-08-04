import jwt from 'jsonwebtoken';

const auth = async (req, res, next) => {
  const authHeader = req.header('Authorization');

  // ✅ Fix: Check if header exists before replacing
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  const token = authHeader.replace('Bearer ', '');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { userId: decoded.id }; // ✅ typo fixed (decodeed → decoded)
    next();
  } catch (error) {
    res.status(401).json({ error: 'Please authenticate' });
  }
};

export default auth;
