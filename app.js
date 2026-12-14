import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';

import logger from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import carRoutes from './routes/carRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';
import apiRoutes from './routes/apiRoutes.js';

import { syncDatabase } from './models/index.js';

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(cookieParser());
app.use(logger);

app.use(session({
    secret: 'web2project-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true
    }
}));

app.get('/', (req, res) => {
    res.redirect('/cars');
});

app.use('/', authRoutes);
app.use('/cars', carRoutes);
app.use('/', rentalRoutes);
app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

syncDatabase().then(() => {
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
});

export default app;
