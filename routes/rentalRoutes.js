
import express from 'express';

import {
    getRentals,
    rentForm,
    rentCar,
    cancelRental,
    adminDashboard
} from '../controllers/rentalController.js';

import {
    checkAuth,
    checkAdmin
} from '../middleware/auth.js';

const router = express.Router();

router.get('/rentals', checkAuth, getRentals);

router.get('/rentals/new/:carId', checkAuth, rentForm);

router.get('/rentals/new', checkAuth, rentForm);

router.post('/rentals', checkAuth, rentCar);

router.post('/rentals/:id/cancel', checkAuth, cancelRental);

router.get('/admin', checkAuth, checkAdmin, adminDashboard);

export default router;
