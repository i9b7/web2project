export const checkLogin = (req, res, next) => {
  if (req.session && req.session.user) return next();
  res.redirect('/login');
};
export const checkAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') return next();
  res.status(403).render('error', { status: 403, message: 'هذه الصفحة متاحة للمسؤول فقط.' });
};