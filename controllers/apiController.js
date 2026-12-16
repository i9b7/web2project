import { Car } from '../models/index.js';

export const getCarsJson = (req, res) => {
    Car.findAll()
    .then(cars => {
        res.set('X-Total-Count', String(cars.length));
        res.json(cars);
    })
    .catch(error => {
        res.status(500).json({
            message: 'Unable to get cars'
        });
    });
};


export const getCarJson = (req, res) => {
    Car.findOne({
        where: { id: req.params.id }
    })
    .then(car => {
        if (!car) {
            return res.status(404).json({
                message: 'Car not found'
            });
        }

        res.json(car);
    })
    .catch(error => {
        res.status(500).json({
            message: 'Unable to get car'
        });
    });
};
