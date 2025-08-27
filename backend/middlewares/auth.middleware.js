import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { error, fail } from '../utils/jsend.js';

const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return fail(res, { token: 'Access denied. No token provided.' }, 401);
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded.id }).select('-password');
    if (!user) {
      return fail(res, { token: 'User not found.' }, 401);
    }
    req.user = user;
    next();
  } catch (e) {
    return error(res, e.message, {});
  }
};

const adminOnly = async (req, res, next) => {
  if ((req.user, req.user.role === 'admin')) {
    return next();
  }
  return fail(res, { message: 'Access denied. Admins only.' }, 403);
};

export { protect, adminOnly };
