import { Car, Rental } from '../models/index.js';
import Validator from '../utils/Validator.js';

const validCategory = category => {
  return category === 'sedan' || category === 'family' || category === 'luxury' || category === 'economy';
};

export const getHome = (req, res, next) => {
  Car.findAll({ order: [['available', 'DESC'], ['id', 'ASC']], limit: 4 })
    .then(cars => res.render('home', { cars: cars }))
    .catch(next);
};

export const getCars = (req, res, next) => {
  const search = String(req.query.search || '').trim();
  let sort = req.query.sort || req.cookies.sortOrder;
  if (sort !== 'featured' && sort !== 'newest' && sort !== 'price_asc' && sort !== 'price_desc') sort = 'featured';
  let category = '';
  if (validCategory(req.query.category)) category = req.query.category;
  let availability = '';
  if (req.query.availability === 'available' || req.query.availability === 'rented') availability = req.query.availability;

  const where = {};
  if (category) where.category = category;
  if (availability) where.available = availability === 'available';
  let order = [['available', 'DESC'], ['id', 'ASC']];
  if (sort === 'price_asc') order = [['available', 'DESC'], ['pricePerDay', 'ASC']];
  if (sort === 'price_desc') order = [['available', 'DESC'], ['pricePerDay', 'DESC']];
  if (sort === 'newest') order = [['available', 'DESC'], ['createdAt', 'DESC'], ['id', 'ASC']];

  Car.findAll({ where: where, order: order }).then(cars => {
    const results = [];
    const query = search.toLowerCase();
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i];
      const text = (car.brand + ' ' + car.model + ' ' + res.locals.carTitle(car) + ' ' + (car.description || '')).toLowerCase();
      if (!search || text.indexOf(query) !== -1) results.push(car);
    }
    res.render('cars/index', { cars: results, search: search, sort: sort, category: category,
      availability: availability, savedSort: req.cookies.sortOrder || '' });
  }).catch(next);
};

export const getCar = (req, res, next) => {
  Car.findOne({ where: { id: req.params.id } }).then(car => {
    if (!car) return res.status(404).render('error', { status: 404, message: 'السيارة المطلوبة غير موجودة.' });
    res.render('cars/show', { car: car, error: null });
  }).catch(next);
};

export const addForm = (req, res) => res.render('cars/form', { car: {}, isEdit: false, error: null });

export const editForm = (req, res, next) => {
  Car.findOne({ where: { id: req.params.id } }).then(car => {
    if (!car) return res.status(404).render('error', { status: 404, message: 'السيارة المطلوبة غير موجودة.' });
    res.render('cars/form', { car: car, isEdit: true, error: null });
  }).catch(next);
};

const readCar = body => ({
  brand: String(body.brand || '').trim(), model: String(body.model || '').trim(),
  year: Number(body.year), pricePerDay: Number(body.pricePerDay), category: body.category,
  imageUrl: String(body.imageUrl || '').trim(), seats: Number(body.seats), doors: Number(body.doors),
  transmission: body.transmission, available: body.available === 'true', description: String(body.description || '').trim()
});

const validCar = data => {
  const validator = new Validator(data);
  return validator.isNonEmpty(data.brand) && validator.isNonEmpty(data.model) && validator.isValidYear(data.year)
    && validator.isPositiveNumber(data.pricePerDay) && validCategory(data.category)
    && Number.isInteger(data.seats) && data.seats >= 2 && data.seats <= 12
    && Number.isInteger(data.doors) && data.doors >= 2 && data.doors <= 6
    && (data.transmission === 'automatic' || data.transmission === 'manual')
    && (!data.imageUrl || /^https?:\/\/[^\s]+$/i.test(data.imageUrl));
};

export const addCar = (req, res, next) => {
  const data = readCar(req.body);
  if (!validCar(data)) return res.status(400).render('cars/form', { car: data, isEdit: false, error: 'راجع الحقول: الاسم والموديل والسنة والسعر والمواصفات ورابط الصورة.' });
  Car.create(data).then(() => res.redirect('/admin/cars')).catch(next);
};

export const editCar = (req, res, next) => {
  const data = readCar(req.body);
  Car.findOne({ where: { id: req.params.id } }).then(car => {
    if (!car) return res.status(404).render('error', { status: 404, message: 'السيارة المطلوبة غير موجودة.' });
    data.id = car.id;
    if (!validCar(data)) return res.status(400).render('cars/form', { car: data, isEdit: true, error: 'أدخل بيانات سيارة صحيحة.' });
    return Rental.findOne({ where: { carId: car.id, status: 'active' } }).then(rental => {
      if (data.available && rental) {
        return res.status(409).render('cars/form', { car: data, isEdit: true, error: 'للسيارة حجز نشط؛ ألغِ الحجز قبل تغييرها إلى متاحة.' });
      }
      return Car.update(data, { where: { id: car.id } }).then(() => res.redirect('/admin/cars'));
    });
  }).catch(next);
};

export const deleteCar = (req, res, next) => {
  Rental.findOne({ where: { carId: req.params.id } }).then(rental => {
    if (rental) return res.status(409).render('error', { status: 409, message: 'لا يمكن حذف سيارة مرتبطة بسجل حجوزات. يمكنك تعديل بياناتها أو جعلها غير متاحة.' });
    return Car.destroy({ where: { id: req.params.id } }).then(count => {
      if (!count) return res.status(404).render('error', { status: 404, message: 'السيارة المطلوبة غير موجودة.' });
      res.redirect('/admin/cars');
    });
  }).catch(next);
};
