import express from 'express';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import logger from './middleware/logger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import carRoutes from './routes/carRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';
import apiRoutes from './routes/apiRoutes.js';
import { getHome } from './controllers/carController.js';
import { syncDatabase, Car } from './models/index.js';
import { seedData } from './utils/seedData.js';
import { categories, carTitle, money, dateLabel, carImage, defaultCarImage, today } from './utils/presentation.js';

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use(session({
  secret: process.env.SESSION_SECRET || 'web2project-local-development-secret',
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 86400000 }
}));
app.use((req, res, next) => {
  const user = req.session.user  ||null;
  res.locals.user = user;
  res.locals.loggedin = Boolean(user);
  res.locals.username = '';
  res.locals.role = '';
  if (user) {
    res.locals.username = user.username;
    res.locals.role = user.role;
  }
  res.locals.currentPath = req.path;
  res.locals.categories = categories;
  res.locals.carTitle = carTitle;
  res.locals.money = money;
  res.locals.dateLabel = dateLabel;
  res.locals.carImage = carImage;
  res.locals.defaultCarImage = defaultCarImage;
  res.locals.today = today();
  next();
});
app.use(express.static(path.join(root, 'public')));
app.get('/', getHome);
app.use('/api', apiRoutes);
app.use('/', authRoutes);
app.use('/cars', carRoutes);
app.use('/', rentalRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
export default app;

export const startServer = () => {
  return syncDatabase()
    .then(() => Car.count())
    .then(count => {
      if (count === 0) return seedData();
    })
    .then(() => {
      const port = Number(process.env.PORT || 3000);
      return app.listen(port, () => console.log('CarRental: http://localhost:' + port));
    });
};
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer().catch(error => { console.error('Unable to start:', error); process.exitCode = 1; });
}