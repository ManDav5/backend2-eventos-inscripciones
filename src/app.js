import express from 'express';
import eventsRouter from './routes/events.router.js';
import sessionsRouter from './routes/sessions.router.js';
import { notFoundHandler, globalErrorHandler } from './middlewares/errorHandler.middleware.js';
import cookieParser from "cookie-parser";
import passport from "passport";
import { initializePassport } from './config/passport.config.js';

const app = express();
app.use(express.json());

app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.get('/',(req,res)=>{
    res.status(200).send('Jelou Jelou, API funcionando');
})

app.get('/api/health', (req, res) =>{
    res.status(200).send('Jelou Jelou, API funcionando');
});

app.use('/api/events',eventsRouter);
app.use('/api/sessions',sessionsRouter);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;