import connection from '../config/database.js';
import User from './User.js';
import Car from './Car.js';
import Rental from './Rental.js';

Rental.belongsTo(User, { foreignKey: 'userId' });
Rental.belongsTo(Car, { foreignKey: 'carId' });

const syncDatabase = () => {
  return connection.sync().then(() => {
    console.log('Database ready');
  });
};
export { connection, User, Car, Rental, syncDatabase };
