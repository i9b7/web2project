class Validator {
  constructor(data = {}) {
    this._data = data;
  }

  get data() {
    return this._data;
  }

  set data(newData) {
    this._data = newData;
  }

  isNonEmpty(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  isValidEmail(email) {
    return typeof email === 'string' && email.includes('@') && email.includes('.');
  }

  isValidPassword(password) {
    return typeof password === 'string' && password.length >= 4;
  }

  isPositiveNumber(value) {
    const num = Number(value);
    return Number.isFinite(num) && num > 0;
  }

  isValidYear(year) {
    const num = Number(year);
    return Number.isInteger(num) && num >= 1900 && num <= 2100;
  }

  isValidDateRange(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return !isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start;
  }
}

export default Validator;
