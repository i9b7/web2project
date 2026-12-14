import User from '../models/User.js';

function showRegister(req, res) {
res.render('auth/register', { error: null, session: req.session });
}

function register(req, res) {
const userData = {
username: req.body.username || req.body.name,
email: req.body.email,
password: req.body.password,
role: 'customer'
};

User.create(userData)
.then((newUser) => {
req.session.user = {
id: newUser.id,
username: newUser.username,
email: newUser.email,
role: newUser.role
};
res.redirect('/login');
})
.catch((err) => {
res.render('auth/register', { error: err.message, session: req.session });
});
}

function showLogin(req, res) {
res.render('auth/login', { error: null, session: req.session });
}

function login(req, res) {
const email = req.body.email;
const password = req.body.password;

User.findOne({ where: { email: email, password: password } })
.then((foundUser) => {
if (!foundUser) {
res.render('auth/login', { error: 'Invalid email or password.', session: req.session });
return;
}

  req.session.user = {
    id: foundUser.id,
    username: foundUser.username,
    email: foundUser.email,
    role: foundUser.role
  };
  res.redirect('/');
})
.catch((err) => {
  res.render('auth/login', { error: err.message, session: req.session });
});
}

function logout(req, res) {
req.session.destroy(() => {
res.redirect('/login');
});
}

function setSortOrder(req, res) {
const order = req.body.sortOrder || req.query.sortOrder;
if (order) {
res.cookie('sortOrder', order, { maxAge: 86400000, httpOnly: true });
}
res.redirect('/');
}

function clearSortOrder(req, res) {
res.clearCookie('sortOrder');
res.redirect('/');
}

export {
showRegister,
register,
showLogin,
login,
logout,
setSortOrder,
clearSortOrder
};