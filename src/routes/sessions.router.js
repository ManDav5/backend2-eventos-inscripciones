import { Router } from 'express'
import { register, login, logout, currentUser } from '../controllers/sessions.controller.js';
import { validateRegister, validateLogin } from '../middlewares/validation.middleware.js';
import { sessionErrorHandler } from '../middlewares/errorHandler.middleware.js';
import { passportCall } from "../middlewares/passport.middleware.js";

const router = Router();

router.post('/register',validateRegister, passportCall("register", {session:false}), register);
router.post('/login', validateLogin, passportCall("login", {session:false}), login);
router.post('/logout', logout);

router.get('/current', passportCall("current", {session:false}), currentUser);

router.use(sessionErrorHandler);

export default router;