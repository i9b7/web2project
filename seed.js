import { sequelize, User, Car, Rental } from './models/index.js';

const seed = async () => {
  try {
    await sequelize.sync({ force: true });

    await User.create({
      username: 'admin',
      email: 'admin@carrental.com',
      password: 'admin123',
      role: 'admin'
    });

    const sara = await User.create({
      username: 'sara',
      email: 'sara@carrental.com',
      password: 'user123'
    });

    const cars = await Car.bulkCreate([
      { brand: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 180 },
      { brand: 'Hyundai', model: 'Elantra', year: 2022, pricePerDay: 150 },
      { brand: 'Kia', model: 'Sportage', year: 2023, pricePerDay: 220, available: false },
      { brand: 'Nissan', model: 'Altima', year: 2021, pricePerDay: 160 },
      { brand: 'Honda', model: 'Accord', year: 2022, pricePerDay: 200 },
      { brand: 'Ford', model: 'Explorer', year: 2023, pricePerDay: 300 },
      { brand: 'Chevrolet', model: 'Tahoe', year: 2022, pricePerDay: 380 },
      { brand: 'Mazda', model: 'CX-5', year: 2023, pricePerDay: 210 },
      { brand: 'Lexus', model: 'ES', year: 2024, pricePerDay: 450 },
      { brand: 'GMC', model: 'Yukon', year: 2023, pricePerDay: 400 }
    ]);

    await Rental.bulkCreate([
      { startDate: '2026-12-01', endDate: '2026-12-04', totalPrice: 540, status: 'completed', userId: sara.id, carId: cars[0].id },
      { startDate: '2026-12-10', endDate: '2026-12-15', totalPrice: 1100, status: 'active', userId: sara.id, carId: cars[2].id },
      { startDate: '2026-12-20', endDate: '2026-12-22', totalPrice: 600, status: 'cancelled', userId: sara.id, carId: cars[5].id }
    ]);

    console.log('Seed done: 2 users, 10 cars, 3 rentals');
  } catch (error) {
    console.error('Seed failed:', error.message);
  } finally {
    await sequelize.close();
  }
};

seed();