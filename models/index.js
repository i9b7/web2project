import connection from '../config/database.js';
import User from './User.js';
import Car from './Car.js';
import Rental from './Rental.js';

// Each rental belongs to one user and one car
Rental.belongsTo(User, { foreignKey: 'userId' });
Rental.belongsTo(Car, { foreignKey: 'carId' });

const syncDatabase = () => {
  return connection.sync()
    .then(() => {
      console.log('Database connected and tables are ready');
    })
    .catch((err) => {
      console.log('Database error: ' + err.message);
    });
};

export { connection, User, Car, Rental, syncDatabase };
