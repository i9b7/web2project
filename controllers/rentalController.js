
import { Car, Rental, User } from '../models/index.js';

export const getRentals = (req, res, next) => {
    Rental.findAll({
        where: {
            userId: req.session.user.id
        },
        include: Car,
        order: [['startDate', 'DESC']]
    })
    .then(rentals => {
        res.render('rentals/index', {
            rentals: rentals
        });
    })
    .catch(error => {
        next(error);
    });
};


export const rentForm = (req, res, next) => {
  const carId = req.query.carId || req.params.carId;
  Car.findOne({
    where: { id: carId }
  })
    .then(car => {
        if (!car || !car.available) {
            return res.status(400).render('error', {
                message: 'Car is not available'
            });
        }

        res.render('rentals/new', {
            car: car,
            error: null
        });
    })
    .catch(error => {
        next(error);
    });
};


export const rentCar = (req, res, next) => {
    const carId = req.body.carId;
    const startDate = req.body.startDate;
    const endDate = req.body.endDate;

    const days = (new Date(endDate) - new Date(startDate))
        / (1000 * 60 * 60 * 24);

    if (!startDate || !endDate
        || !Number.isFinite(days) || days < 1) {
        return res.status(400).render('error', {
            message: 'Please enter valid rental dates'
        });
    }

    Car.findOne({
        where: { id: carId }
    })
    .then(car => {
        if (!car || !car.available) {
            return res.status(400).render('error', {
                message: 'Car is not available'
            });
        }

        const totalPrice = days * car.pricePerDay;

        return Rental.create({
            startDate: startDate,
            endDate: endDate,
            totalPrice: totalPrice,
            status: 'active',
            userId: req.session.user.id,
            carId: car.id
        })
        .then(() => {
            return Car.update({
                available: false
            }, {
                where: { id: car.id }
            });
        })
        .then(() => {
            res.redirect('/rentals');
        });
    })
    .catch(error => {
        next(error);
    });
};


export const cancelRental = (req, res, next) => {
    Rental.findOne({
        where: {
            id: req.params.id,
            userId: req.session.user.id,
            status: 'active'
        }
    })
    .then(rental => {
        if (!rental) {
            return res.status(404).render('error', {
                message: 'Active rental not found'
            });
        }

        return Rental.update({
            status: 'cancelled'
        }, {
            where: { id: rental.id }
        })
        .then(() => {
            return Car.update({
                available: true
            }, {
                where: { id: rental.carId }
            });
        })
        .then(() => {
            res.redirect('/rentals');
        });
    })
    .catch(error => {
        next(error);
    });
};


export const adminDashboard = (req, res, next) => {
    Rental.findAll({
        include: [User, Car]
    })
    .then(rentals => {
        return Car.count()
        .then(carCount => {
            res.render('admin/dashboard', {
                rentals: rentals,
                carCount: carCount
            });
        });
    })
    .catch(error => {
        next(error);
    });
};
