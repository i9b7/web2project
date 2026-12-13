function checkAuth(req, res, next) {
  if (req.session && req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
}

function checkAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    next();
  } else {
    res.status(403).render('error', {
      status: 403,
      message: 'You are not allowed to access this page.'
    });
  }
}

export { checkAuth, checkAdmin };