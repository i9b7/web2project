import { connection, syncDatabase } from './models/index.js';
import { seedData } from './utils/seedData.js';

syncDatabase()
  .then(() => seedData())
  .then(() => {
    console.log('Seed ready: test accounts and at least 10 cars. Existing data was preserved.');
  })
  .catch(error => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .then(() => connection.close())
  .catch(error => {
    console.error('Unable to close database:', error.message);
    process.exitCode = 1;
  });