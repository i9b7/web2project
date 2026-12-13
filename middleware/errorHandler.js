function notFoundHandler(req, res, next) {
  res.status(404).render('error', {
    status: 404,
    message: 'Page not found.'
  });
}

function errorHandler(err, req, res, next) {
  console.log(err);
  const status = err.status || 500;
  res.status(status).render('error', {
    status: status,
    message: err.message || 'Server error.'
  });
}

export { notFoundHandler, errorHandler };