import { Router } from 'express'
import { register, login, logout, currentUser } from '../controllers/sessions.controller.js';
import { validateRegister, validateLogin } from '../middlewares/validation.middleware.js';
import { sessionErrorHandler } from '../middlewares/errorHandler.middleware.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import passport from "passport";

const router = Router();

router.post('/register',validateRegister, passport.authenticate("register", {session:false}), register);
router.post('/login', validateLogin, passport.authenticate("login", {session:false}), login);
router.post('/logout',authMiddleware, logout);

router.get('/current', authMiddleware, passport.authenticate("current", {session:false}), currentUser);

router.use(sessionErrorHandler);

export default router;