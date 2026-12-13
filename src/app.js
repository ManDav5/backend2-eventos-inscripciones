import express from 'express';
import eventsRouter from './routes/events.router.js';
import sessionsRouter from './routes/sessions.router.js';
import { notFoundHandler, globalErrorHandler } from './middlewares/errorHandler.middleware.js';
import { cookieParser } from "cookie-parser";

const app = express();
app.use(express.json());

app.use(cookieParser());

app.get('/',(req,res)=>{
    res.status(200).send('Jelou Jelou, API funcionando');
})

app.get('/api/health', (req, res) =>{
    res.status(200).send('Jelou Jelou, API funcionando');
});

app.use('/api/events',eventsRouter);
app.use('/api/session',sessionsRouter);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;