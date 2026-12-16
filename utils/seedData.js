import { User, Car } from '../models/index.js';
import { hashPassword } from './password.js';

const addUserIfMissing = (username, email, password, role) => {
  return User.findOne({ where: { email: email } }).then(user => {
    if (!user) {
      return User.create({ username: username, email: email, password: hashPassword(password), role: role });
    }
  });
};

export const seedData = () => {
  const cars = [
    ['Toyota', 'Camry', 2025, 180, 'sedan', 5], ['Hyundai', 'Elantra', 2024, 120, 'economy', 5],
    ['Lexus', 'ES', 2025, 350, 'luxury', 5], ['Nissan', 'Altima', 2024, 150, 'sedan', 5],
    ['Kia', 'Sportage', 2025, 220, 'family', 5], ['Honda', 'Accord', 2025, 200, 'sedan', 5],
    ['Ford', 'Explorer', 2025, 300, 'family', 7], ['Chevrolet', 'Tahoe', 2025, 380, 'family', 7],
    ['Mazda', 'CX-5', 2025, 210, 'family', 5], ['GMC', 'Yukon', 2025, 400, 'luxury', 7]
  ];
  let sequence = addUserIfMissing('admin', 'admin@carrental.com', 'admin123', 'admin')
    .then(() => addUserIfMissing('sara', 'sara@carrental.com', 'user123', 'customer'));

  // نفحص كل سيارة قبل إضافتها حتى لا يكرر seed البيانات أو يحذفها.
  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    sequence = sequence.then(() => {
      return Car.findOne({ where: { brand: car[0], model: car[1] } }).then(existing => {
        if (!existing) {
          return Car.create({
            brand: car[0], model: car[1], year: car[2], pricePerDay: car[3],
            category: car[4], seats: car[5], description: 'تكييف، شاشة ملاحة، كاميرا خلفية، مثبت سرعة.'
          });
        }
      });
    });
  }
  return sequence;
};