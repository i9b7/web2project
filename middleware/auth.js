export const checkLogin = (req, res, next) => {
  if (req.session && req.session.loggedin) {
    return next();
  }
  return res.redirect('/login');
};

export const checkAdmin = (req, res, next) => {
  if (req.session && req.session.loggedin && req.session.role === 'admin') {
    return next();
  }
  return res.status(403).render('error', {
    message: 'Access denied: Admin privileges required.'
  });
};