import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const Car = connection.define('Car', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  brand: { type: DataTypes.STRING, allowNull: false },
  model: { type: DataTypes.STRING, allowNull: false },
  year: { type: DataTypes.INTEGER, allowNull: false },
  pricePerDay: { type: DataTypes.FLOAT, allowNull: false, validate: { min: 1 } },
  available: { type: DataTypes.BOOLEAN, defaultValue: true },
  category: { type: DataTypes.STRING, allowNull: false, defaultValue: 'sedan' },
  imageUrl: { type: DataTypes.STRING, defaultValue: '' },
  seats: { type: DataTypes.INTEGER, defaultValue: 5 },
  doors: { type: DataTypes.INTEGER, defaultValue: 4 },
  transmission: { type: DataTypes.STRING, defaultValue: 'automatic' },
  description: { type: DataTypes.TEXT, defaultValue: '' }
}, { timestamps: true, freezeTableName: true });
export default Car;