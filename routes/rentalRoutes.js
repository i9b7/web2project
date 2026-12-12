import express from 'express';

import {
    getRentals,
    rentForm,
    rentCar,
    cancelRental,
    adminDashboard
} from '../controllers/rentalController.js';

import {
    checkLogin,
    checkAdmin
} from '../middleware/auth.js';

const router = express.Router();

router.get('/rentals', checkLogin, getRentals);

router.get('/rentals/new/:carId', checkLogin, rentForm);

router.post('/rentals', checkLogin, rentCar);

router.post('/rentals/:id/cancel', checkLogin, cancelRental);

router.get('/admin', checkLogin, checkAdmin, adminDashboard);

export default router;