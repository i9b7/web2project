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
    checkLogin,
    checkAdmin
} from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCars);

router.get('/new', checkLogin, checkAdmin, addForm);

router.post('/', checkLogin, checkAdmin, addCar);

router.get('/:id', getCar);

router.get('/:id/edit', checkLogin, checkAdmin, editForm);

router.post('/:id/edit', checkLogin, checkAdmin, editCar);

router.post('/:id/delete', checkLogin, checkAdmin, deleteCar);

export default router;