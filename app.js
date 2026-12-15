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

app.use((req, res, next) => {
  const currentUser = req.session && req.session.user ? req.session.user : null;
  res.locals.user = currentUser;
  res.locals.loggedin = Boolean(currentUser);
  res.locals.username = currentUser ? currentUser.username : null;
  res.locals.role = currentUser ? currentUser.role : null;
  next();
});

app.use(express.static('public'));
app.get('/', (req, res) => {
  res.redirect('/cars');
});

app.use('/api', apiRoutes);
app.use('/', authRoutes);
app.use('/cars', carRoutes);
app.use('/', rentalRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

const PORT = 3000;

syncDatabase().then(() => {
  app.listen(PORT, () => {
    console.log('Server running on http://localhost:' + PORT);
  });
});