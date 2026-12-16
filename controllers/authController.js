import User from '../models/User.js';
import Validator from '../utils/Validator.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

const renderAuth = (res, mode, error = null, values = {}, status = 200) =>
  res.status(status).render('auth/' + mode, { mode, error, values });
export const showRegister = (req, res) => renderAuth(res, 'register');
export const showLogin = (req, res) => renderAuth(res, 'login');

const startSession = (req, res, next, user) => {
  req.session.regenerate(error => {
    if (error) return next(error);
    req.session.user = { id: user.id, username: user.username, role: user.role };
    req.session.loggedin = true;
    req.session.username = user.username;
    req.session.role = user.role;
    req.session.cookie.maxAge = req.body.remember === 'on' ? 7 * 86400000 : 86400000;
    req.session.save(error => {
      if (error) return next(error);
      res.redirect(user.role === 'admin' ? '/admin' : '/cars');
    });
  });
};
export const register = (req, res, next) => {
  const values = { username: String(req.body.username || '').trim(), email: String(req.body.email || '').trim().toLowerCase() };
  const validator = new Validator();
  validator.data = { username: values.username, email: values.email, password: req.body.password };
  const data = validator.data;
  if (!validator.isNonEmpty(data.username) || !validator.isValidEmail(data.email) || !validator.isValidPassword(data.password)) {
    return renderAuth(res, 'register', 'أدخل الاسم وبريدًا صحيحًا وكلمة مرور من 4 أحرف على الأقل.', values, 400);
  }
  if (req.body.password !== req.body.confirmPassword) return renderAuth(res, 'register', 'تأكيد كلمة المرور غير مطابق.', values, 400);
  User.create({ username: values.username, email: values.email, password: hashPassword(data.password), role: 'customer' })
    .then(user => startSession(req, res, next, user))
    .catch(error => {
      if (error.name === 'SequelizeUniqueConstraintError') return renderAuth(res, 'register', 'الاسم أو البريد الإلكتروني مستخدم مسبقًا.', values, 409);
      next(error);
    });
};
export const login = (req, res, next) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  User.findOne({ where: { email: email } }).then(user => {
    if (!user  || !verifyPassword(password, user.password)) return renderAuth(res, 'login', 'البريد الإلكتروني أو كلمة المرور غير صحيحة.', { email: email }, 401);
    startSession(req, res, next, user);
  }).catch(next);
};
export const logout = (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error);
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};
export const setSortOrder = (req, res) => {
  const sort = req.body.sortOrder  || req.query.sortOrder;
  if (sort === 'featured' || sort === 'newest' || sort === 'price_asc' || sort === 'price_desc') res.cookie('sortOrder', sort, { maxAge: 30 * 86400000, httpOnly: true, sameSite: 'lax' });
  res.redirect('/cars');
};
export const clearSortOrder = (req, res) => {
  res.clearCookie('sortOrder');
  res.redirect('/cars');
};