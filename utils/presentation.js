import { carImages } from './carImages.js';

const brands = { Toyota: 'تويوتا', Hyundai: 'هيونداي', Kia: 'كيا', Nissan: 'نيسان', Honda: 'هوندا', Ford: 'فورد', Chevrolet: 'شيفروليه', Mazda: 'مازدا', Lexus: 'لكزس', GMC: 'جي إم سي' };
const models = { Camry: 'كامري', Elantra: 'إلنترا', Sportage: 'سبورتاج', Altima: 'ألتيما', Accord: 'أكورد', Explorer: 'إكسبلورر', Tahoe: 'تاهو', 'CX-5': 'CX-5', ES: 'ES', Yukon: 'يوكون' };
export const categories = { sedan: 'سيدان', family: 'عائلية', luxury: 'فاخرة', economy: 'اقتصادية' };
export const carTitle = car => (brands[car.brand] || car.brand) + ' ' + (models[car.model] || car.model) + ' ' + car.year;
export const money = value => Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
export const dateLabel = value => new Date(value).toLocaleDateString('en-GB', { timeZone: 'UTC' });
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' });

export const defaultCarImage = car => {
  const name = (car.brand + ' ' + car.model).trim().toLowerCase();
  for (let i = 0; i < carImages.length; i++) {
    if (carImages[i].name.toLowerCase() === name || carImages[i].arabic.toLowerCase() === name) {
      return carImages[i].src;
    }
  }
  return '/images/cars/default-car.svg';
};
export const carImage = car => {
  const custom = String(car.imageUrl || '').trim();
  if (/^https?:\/\/[^\s]+$/i.test(custom)) return custom;
  return defaultCarImage(car);
};
