import jwt from "jsonwebtoken";
import { envConfig } from "../config/env.config.js";

export const generateToken = (payload) => {
    return jwt.sign(payload, envConfig.jwtSecret, {expiresIn: "1h"});
};

export const verifyToken = (token) =>{
    return jwt.verify(token, envConfig.jwtSecret)
};