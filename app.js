import express from 'express';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { sequelize } from './models/index.js';
import logger from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import carRoutes from './routes/carRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';
import apiRoutes from './routes/apiRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(cookieParser());
app.use(
  session({
    secret: 'car-rental-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true
    }
  })
);

app.use(logger);

app.use((req, res, next) => {
  res.locals.session = req.session;
  res.locals.sortOrder = req.cookies.sortOrder || null;
  next();
});

app.use('/cars', carRoutes);
app.use('/', rentalRoutes);
app.use('/api', apiRoutes);
app.use('/', authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  try {
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log('Server running on http://localhost:' + PORT);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
};

startServer();