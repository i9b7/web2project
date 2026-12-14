
import express from 'express';

import {
    getCars,
    getCar,
    addForm,
    addCar,
    editForm,
    editCar,
    deleteCar
} from '../controllers/carController.js';

import {
    checkAuth,
    checkAdmin
} from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCars);

router.get('/new', checkAuth, checkAdmin, addForm);

router.post('/', checkAuth, checkAdmin, addCar);

router.get('/:id', getCar);

router.get('/:id/edit', checkAuth, checkAdmin, editForm);

router.post('/:id/edit', checkAuth, checkAdmin, editCar);

router.post('/:id/delete', checkAuth, checkAdmin, deleteCar);

export default router;
