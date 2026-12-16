export const notFoundHandler = (req, res) => {
  res.status(404).render('error', { status: 404, message: 'الصفحة التي تبحث عنها غير موجودة.' });
};
export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error(err);
  const status = err.status || 500;
  res.status(status).render('error', { status, message: status === 500 ? 'حدث خطأ أثناء معالجة الطلب. حاول مرة أخرى.' : err.message });
};