import { Router } from 'express'
import { register, login, logout, currentUser } from '../controllers/sessions.controller.js';
import { validateRegister, validateLogin } from '../middlewares/validation.middleware.js';
import { sessionErrorHandler } from '../middlewares/errorHandler.middleware.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register',validateRegister, register);
router.post('/login',login);
router.post('/logout',authMiddleware, validateLogin, logout);

router.get('/current', authMiddleware, currentUser);

router.use(sessionErrorHandler);

export default router;