import SessionsService from "../services/sessions.service.js";
import { generateToken } from "../utils/jwt.util.js"

export async function register(req,res,next) {
    try{
        const newUser = await SessionsService.register(req.body);
        res.status(201).json({
            status: 'success',
            message: 'Usuario creado',
            payload: {
                first_name: newUser.first_name,
                last_name: newUser.last_name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch(error){
        next(error);
    }
};

export async function login(req,res,next) {
    try{

        const {email, password} = req.body;

        if (!email || !password){
            return res.status (401).json ({status: "error", message: "Credenciales inválidas"});
        }

        const normalizedEmail = email.toLowerCase().trim();
        
        const user = await SessionsService.login({email: normalizedEmail, password});

        if (!user){
            return res.status(401).json({status: "error", message: "Credenciales inválidas"});
        }

        const tokenUser = {
            id: user._id,
            email: user.email,
            role: user.role,
        }
        const token = generateToken(tokenUser);

        res.cookie(cookie, token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        })
        
        res.status(200).json({
            status: 'success',
            message: 'Bienvenido'
        })

    } catch(error){
        next (error);
    }

};

export async function currentUser(req,res,next) {
    res.status(200).json({status: "succress", payload: req.user});
}
