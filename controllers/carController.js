import { Car, Rental } from '../models/index.js';
import { Op } from 'sequelize';

export const getCars = (req, res, next) => {
    const search = req.query.search || '';
    const sort = req.query.sort || req.cookies.sortOrder || 'newest';

    let order = [['createdAt', 'DESC']];

    if (sort === 'price_asc') {
        order = [['pricePerDay', 'ASC']];
    }

    if (sort === 'price_desc') {
        order = [['pricePerDay', 'DESC']];
    }

    Car.findAll({
        where: {
            brand: {
                [Op.like]: '%' + search + '%'
            }
        },
        order: order
    })
    .then(cars => {
        res.render('cars/index', {
            cars: cars,
            search: search,
            sort: sort
        });
    })
    .catch(error => {
        next(error);
    });
};


export const getCar = (req, res, next) => {
    Car.findOne({
        where: { id: req.params.id }
    })
    .then(car => {
        if (!car) {
            return res.status(404).render('error', {
                message: 'Car not found'
            });
        }

        res.render('cars/show', { car: car });
    })
    .catch(error => {
        next(error);
    });
};


export const addForm = (req, res) => {
    res.render('cars/form', {
        car: null,
        error: null
    });
};


export const addCar = (req, res, next) => {
    const brand = req.body.brand;
    const model = req.body.model;
    const year = Number(req.body.year);
    const pricePerDay = Number(req.body.pricePerDay);

    if (!brand || !model || !year || pricePerDay <= 0
        || !Number.isFinite(pricePerDay)) {
        return res.status(400).render('cars/form', {
            car: req.body,
            error: 'Please enter valid car information'
        });
    }

    Car.create({
        brand: brand,
        model: model,
        year: year,
        pricePerDay: pricePerDay
    })
    .then(() => {
        res.redirect('/cars');
    })
    .catch(error => {
        next(error);
    });
};


export const editForm = (req, res, next) => {
    Car.findOne({
        where: { id: req.params.id }
    })
    .then(car => {
        if (!car) {
            return res.status(404).render('error', {
                message: 'Car not found'
            });
        }

        res.render('cars/form', {
            car: car,
            error: null
        });
    })
    .catch(error => {
        next(error);
    });
};


export const editCar = (req, res, next) => {
    const brand = req.body.brand;
    const model = req.body.model;
    const year = Number(req.body.year);
    const pricePerDay = Number(req.body.pricePerDay);

    if (!brand || !model || !year || pricePerDay <= 0
        || !Number.isFinite(pricePerDay)) {
        return res.status(400).render('error', {
            message: 'Please enter valid car information'
        });
    }

    Car.update({
        brand: brand,
        model: model,
        year: year,
        pricePerDay: pricePerDay
    }, {
        where: { id: req.params.id }
    })
    .then(result => {
        if (result[0] === 0) {
            return res.status(404).render('error', {
                message: 'Car not found'
            });
        }

        res.redirect('/cars/' + req.params.id);
    })
    .catch(error => {
        next(error);
    });
};


export const deleteCar = (req, res, next) => {
    Rental.findOne({
        where: { carId: req.params.id }
    })
    .then(rental => {
        if (rental) {
            return res.status(400).render('error', {
                message: 'This car has rental records'
            });
        }

        return Car.destroy({
            where: { id: req.params.id }
        })
        .then(result => {
            if (result === 0) {
                return res.status(404).render('error', {
                    message: 'Car not found'
                });
            }

            res.redirect('/cars');
        });
    })
    .catch(error => {
        next(error);
    });
};