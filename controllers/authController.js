import { User } from '../models/index.js';

export const showRegister = (req, res) => {
res.render('auth/register', { error: null });
};

export const register = async (req, res, next) => {
try {
const { username, email, password } = req.body;
if (!username || !email || !password) {
  return res.status(400).render('auth/register', {
    error: 'Please fill in all required fields.'
  });
}

const existingUser = await User.findOne({ where: { email } });
if (existingUser) {
  return res.status(400).render('auth/register', {
    error: 'Email is already registered.'
  });
}

const newUser = await User.create({
  username,
  email,
  password,
  role: 'customer'
});

req.session.userId = newUser.id;
req.session.username = newUser.username;
req.session.role = newUser.role;
req.session.loggedin = true;

return res.redirect('/');
} catch (err) {
return next(err);
}
};

export const showLogin = (req, res) => {
res.render('auth/login', { error: null });
};

export const login = async (req, res, next) => {
try {
const { email, password } = req.body;

if (!email || !password) {
  return res.status(400).render('auth/login', {
    error: 'Please enter email and password.'
  });
}

const user = await User.findOne({ where: { email } });
if (!user || user.password !== password) {
  return res.status(401).render('auth/login', {
    error: 'Invalid email or password.'
  });
}

req.session.userId = user.id;
req.session.username = user.username;
req.session.role = user.role;
req.session.loggedin = true;

return res.redirect('/');
} catch (err) {
return next(err);
}
};

export const logout = (req, res, next) => {
req.session.destroy((err) => {
if (err) {
return next(err);
}
res.clearCookie('sortOrder');
return res.redirect('/login');
});
};

export const setSortOrder = (req, res) => {
const allowedOrders = ['asc', 'desc', 'price_asc', 'price_desc', 'newest'];
const selectedOrder = req.body.sortOrder || req.query.sortOrder;

if (selectedOrder && allowedOrders.includes(selectedOrder)) {
res.cookie('sortOrder', selectedOrder, {
maxAge: 7 * 24 * 60 * 60 * 1000,
httpOnly: true
});
}

const backUrl = req.get('Referer') || '/cars';
return res.redirect(backUrl);
};

export const clearSortOrder = (req, res) => {
res.clearCookie('sortOrder');
const backUrl = req.get('Referer') || '/cars';
return res.redirect(backUrl);
};