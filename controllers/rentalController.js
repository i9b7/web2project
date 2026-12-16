import { connection, Car, Rental, User } from '../models/index.js';
import Validator from '../utils/Validator.js';
import { today } from '../utils/presentation.js';

export const getRentals = (req, res, next) => {
  Rental.findAll({ where: { userId: req.session.user.id }, include: Car, order: [['createdAt', 'DESC']] })
    .then(rentals => res.render('rentals/index', { rentals: rentals }))
    .catch(next);
};

export const rentForm = (req, res, next) => {
  Car.findOne({ where: { id: req.query.carId || req.params.carId } }).then(car => {
    if (!car) return res.status(404).render('error', { status: 404, message: 'السيارة المطلوبة غير موجودة.' });
    res.render('rentals/new', { car: car, error: car.available ? null : 'السيارة غير متاحة حاليًا.' });
  }).catch(next);
};

export const rentCar = (req, res, next) => {
  const carId = req.body.carId;
  const startDate = req.body.startDate;
  const endDate = req.body.endDate;
  const validator = new Validator(req.body);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate || '') || !/^\d{4}-\d{2}-\d{2}$/.test(endDate || '')
    || !validator.isValidDateRange(startDate, endDate) || startDate < today()
    || new Date(startDate).toISOString().slice(0, 10) !== startDate || new Date(endDate).toISOString().slice(0, 10) !== endDate) {
    return res.status(400).render('error', { status: 400, message: 'اختر تاريخ استلام من اليوم أو بعده، وتاريخ إرجاع بعد الاستلام بيوم على الأقل.' });
  }
  // المعاملة تربط حجز السيارة بإنشاء السجل: عند فشل أي خطوة تتراجع الخطوات كلها.
  connection.transaction(transaction => {
    return Car.update({ available: false }, { where: { id: carId, available: true }, transaction: transaction })
      .then(result => {
        if (!result[0]) {
          const error = new Error('السيارة غير متاحة حاليًا. اختر سيارة أخرى.');
          error.status = 409;
          throw error;
        }
        return Car.findOne({ where: { id: carId }, transaction: transaction });
      })
      .then(car => {
        const days = (new Date(endDate) - new Date(startDate)) / 86400000;
        return Rental.create({ carId: car.id, userId: req.session.user.id, startDate: startDate, endDate: endDate,
          totalPrice: Math.round(days * car.pricePerDay * 100) / 100, status: 'active' }, { transaction: transaction });
      });
  }).then(() => res.redirect('/rentals')).catch(next);
};

export const cancelRental = (req, res, next) => {
  connection.transaction(transaction => {
    const where = { id: req.params.id, status: 'active' };
    if (req.session.user.role !== 'admin') where.userId = req.session.user.id;
    return Rental.findOne({ where: where, transaction: transaction }).then(rental => {
      if (!rental) {
        const error = new Error('الحجز النشط المطلوب غير موجود.');
        error.status = 404;
        throw error;
      }
      return Rental.update({ status: 'cancelled' }, { where: where, transaction: transaction })
        .then(() => Car.update({ available: true }, { where: { id: rental.carId }, transaction: transaction }));
    });
  }).then(() => res.redirect(req.session.user.role === 'admin' ? '/admin/rentals' : '/rentals')).catch(next);
};

export const adminDashboard = (req, res, next) => {
  Car.findAll({ order: [['available', 'DESC'], ['id', 'ASC']] }).then(cars => {
    return Rental.findAll({ include: [User, Car], order: [['createdAt', 'DESC']] }).then(rentals => {
      const stats = { totalCars: cars.length, availableCars: 0, activeRentals: 0, completedRentals: 0, cancelledRentals: 0, revenue: 0 };
      for (let i = 0; i < cars.length; i++) {
        if (cars[i].available) stats.availableCars++;
      }
      for (let i = 0; i < rentals.length; i++) {
        const rental = rentals[i];
        if (rental.status === 'active') stats.activeRentals++;
        if (rental.status === 'completed') stats.completedRentals++;
        if (rental.status === 'cancelled') stats.cancelledRentals++;
        if (rental.status !== 'cancelled') stats.revenue += rental.totalPrice;
      }
      let panel = 'overview';
      if (req.path === '/admin/cars') panel = 'cars';
      if (req.path === '/admin/rentals') panel = 'rentals';
      if (req.path === '/admin/reports') panel = 'reports';
      res.render('admin/dashboard', { cars: cars, rentals: rentals, stats: stats, panel: panel });
    });
  }).catch(next);
};
