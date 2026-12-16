import { Sequelize } from 'sequelize';
import { fileURLToPath } from 'node:url';

const connection = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DATABASE_PATH || fileURLToPath(new URL('../database.sqlite', import.meta.url)),
  logging: false
});
export default connection;