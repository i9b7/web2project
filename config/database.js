import { Sequelize } from 'sequelize';

const connection = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

export default connection;