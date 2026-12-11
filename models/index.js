import sequelize from '../config/database.js';
import User from './User.js';
import Car from './Car.js';
import Rental from './Rental.js';

// User 1 ---- N Rental
User.hasMany(Rental, { foreignKey: 'userId' });
Rental.belongsTo(User, { foreignKey: 'userId' });

// Car 1 ---- N Rental
Car.hasMany(Rental, { foreignKey: 'carId' });
Rental.belongsTo(Car, { foreignKey: 'carId' });

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Database connected and tables are ready');
  } catch (error) {
    console.error('Database error:', error.message);
  }
};

export { sequelize, User, Car, Rental, syncDatabase };
