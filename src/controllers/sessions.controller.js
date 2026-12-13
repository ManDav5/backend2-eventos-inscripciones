import SessionsService from "../services/sessions.service.js";
import { generateToken } from "../utils/jwt.util.js"

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", 
}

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
        const user = await SessionsService.login({email: email, password});
        if (!user){
            return res.status(401).json({status: "error", message: "Credenciales inválidas"});
        }
        const tokenUser = {
            id: user._id,
            email: user.email,
            role: user.role,
        }
        const token = generateToken(tokenUser)
        res.cookie("cookieTokenUser", token, {...cookieOptions, maxAge: 60 * 60 * 1000})
        .status(200)
        .json({
            status: 'success',
            message: 'Bienvenido',
            payload: tokenUser
        })
    } catch(error){
        next (error);
    }
};

export async function currentUser(req,res,next) {
    res.status(200).json({status: "success", payload: req.user});
};

export async function logout(req,res) {
    res.clearCookie("cookieTokenUser", cookieOptions);
    res.status(200).json({ status: "success", message: "Se cerró la sesión correctamente"});
}
