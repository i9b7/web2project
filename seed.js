import { connection, User, Car, Rental } from './models/index.js';

let sara;
let toyota;
let kia;
let ford;

connection.sync({ force: true })
  .then(() => User.create({ username: 'admin', email: 'admin@carrental.com', password: 'admin123', role: 'admin' }))
  .then(() => User.create({ username: 'sara', email: 'sara@carrental.com', password: 'user123' }))
  .then((result) => {
    sara = result;
    return Car.create({ brand: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 180 });
  })
  .then((result) => {
    toyota = result;
    return Car.create({ brand: 'Hyundai', model: 'Elantra', year: 2022, pricePerDay: 150 });
  })
  .then(() => Car.create({ brand: 'Kia', model: 'Sportage', year: 2023, pricePerDay: 220, available: false }))
  .then((result) => {
    kia = result;
    return Car.create({ brand: 'Nissan', model: 'Altima', year: 2021, pricePerDay: 160 });
  })
  .then(() => Car.create({ brand: 'Honda', model: 'Accord', year: 2022, pricePerDay: 200 }))
  .then(() => Car.create({ brand: 'Ford', model: 'Explorer', year: 2023, pricePerDay: 300 }))
  .then((result) => {
    ford = result;
    return Car.create({ brand: 'Chevrolet', model: 'Tahoe', year: 2022, pricePerDay: 380 });
  })
  .then(() => Car.create({ brand: 'Mazda', model: 'CX-5', year: 2023, pricePerDay: 210 }))
  .then(() => Car.create({ brand: 'Lexus', model: 'ES', year: 2024, pricePerDay: 450 }))
  .then(() => Car.create({ brand: 'GMC', model: 'Yukon', year: 2023, pricePerDay: 400 }))
  .then(() => Rental.create({ startDate: '2026-12-01', endDate: '2026-12-04', totalPrice: 540, status: 'completed', userId: sara.id, carId: toyota.id }))
  .then(() => Rental.create({ startDate: '2026-12-10', endDate: '2026-12-15', totalPrice: 1100, status: 'active', userId: sara.id, carId: kia.id }))
  .then(() => Rental.create({ startDate: '2026-12-20', endDate: '2026-12-22', totalPrice: 600, status: 'cancelled', userId: sara.id, carId: ford.id }))
  .then(() => {
    console.log('Seed done: 2 users, 10 cars, 3 rentals');
  })
  .catch((err) => {
    console.log('Seed failed: ' + err.message);
  });