import express from 'express';
import {
  showRegister,
  register,
  showLogin,
  login,
  logout,
  setSortOrder,
  clearSortOrder
} from '../controllers/authController.js';

const router = express.Router();

router.get('/register', showRegister);
router.post('/register', register);
router.get('/login', showLogin);
router.post('/login', login);
router.post('/logout', logout);
router.get('/logout', logout);
router.post('/sort', setSortOrder);
router.get('/sort', setSortOrder);
router.post('/sort/clear', clearSortOrder);

export default router;