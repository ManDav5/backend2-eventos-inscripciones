import { verifyToken } from '../utils/jwt.util.js';

export const authMiddleware = (req,res,next) => {
    try{
        const token = req.cookies ? req.cookies.cookieTokenUser : null;
        if (!token) {
            return res.status(401).json({ message: 'No autorizado'});
        }

        const decoded = verifyToken(token);
        req.user = decoded;
        next ();
    }
    catch (error){
        return res.status (401).json({ message: 'No autorizado'});
    }
}