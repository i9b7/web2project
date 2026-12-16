import express from 'express';

import {
    getCarsJson,
    getCarJson
} from '../controllers/apiController.js';

const router = express.Router();

router.get('/cars', getCarsJson);

router.get('/cars/:id', getCarJson);

export default router;
