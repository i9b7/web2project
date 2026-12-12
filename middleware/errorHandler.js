export const notFoundHandler = (req, res, next) => {
  const err = new Error('Page not found');
  err.status = 404;
  next(err);
};

export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  console.error(err);
  res.status(status).render('error', {
    message: err.message || 'Internal Server Error'
  });
};