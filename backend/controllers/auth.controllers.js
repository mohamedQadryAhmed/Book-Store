import validator from 'validator';
import User from '../models/User.js';
import { success, fail, error } from '../utils/jsend.js';
import {
  comparePassword,
  generateToken,
  hashPassword,
} from '../utils/helpers.js';

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if email is exists
    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return fail(res, { email: 'Email already in use' });
    }

    if (!validator.isEmail(email)) {
      return fail(res, { email: 'Email is not valid' });
    }

    const user = new User({
      name,
      email,
      password: await hashPassword(password),
    });
    await user.save();
    const token = generateToken(user);

    // Add Token to Cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.APP_ENV === 'production',
      sameSite: process.env.APP_ENV === 'production' ? 'none' : 'Strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return success(
      res,
      { email: user.email, name: user.name },
      'User registered successfully',
      201
    );
  } catch (e) {
    return error(res, 'Registration failed', { error: e.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return fail(res, { email: 'Email and Password are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return fail(res, { email: 'Invalid credentials' });
    }

    // Check Password
    if (!comparePassword(user.password, password)) {
      return fail(res, { email: 'Invalid Password' });
    }
    const token = generateToken(user);

    // Add Token to Cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.APP_ENV === 'production',
      sameSite: process.env.APP_ENV === 'production' ? 'none' : 'Strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return success(
      res,
      { name: user.name, email: user.email, role: user.role },
      'User Login successfully',
      200
    );
  } catch (e) {
    return error(res, 'Login failed', { error: e.message });
  }
};

const logout = async (req, res) => {
  try {
    // Clear the cookie
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.APP_ENV === 'production',
      sameSite: 'Strict',
    });

    return success(res, {}, 'User Logout successfully', 200);
  } catch (e) {
    return error(res, 'Logout failed', { error: e.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return fail(res, { email: 'Unauthorized, Please login.' }, 401);
    }
    return success(res, user, '', 200);
  } catch (e) {
    return error(res, e.message);
  }
};

export { register, login, logout, getProfile };
