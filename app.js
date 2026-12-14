import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import logger from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use(
  session({
    secret: 'web2project-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 86400000
    }
  })
);

app.use('/', authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;