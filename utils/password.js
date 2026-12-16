import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export const hashPassword = password => {
  const salt = randomBytes(16).toString('hex');
  return 'scrypt:' + salt + ':' + scryptSync(password, salt, 64).toString('hex');
};
export const verifyPassword = (password, stored) => {
  if (!stored.startsWith('scrypt:')) return false;
  const parts = stored.split(':');
  const salt = parts[1];
  const digest = parts[2];
  const expected = Buffer.from(digest, 'hex');
  const actual = scryptSync(password, salt, 64);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};