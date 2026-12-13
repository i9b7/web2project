import { DataTypes } from 'sequelize';
import connection from '../config/database.js';

const rentalSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'active'
  },
  userId: {
    type: DataTypes.INTEGER
  },
  carId: {
    type: DataTypes.INTEGER
  }
};

const Rental = connection.define('Rental', rentalSchema, { timestamps: true, freezeTableName: true });

export default Rental;