import passport from "passport";
import { generateToken } from "../utils/jwt.util.js";
import { Strategy as JWTStrategy } from "passport-jwt";
import { Strategy as LocalStrategy } from "passport-local";
import SessionsService from "../services/sessions.service.js";
import { envConfig } from "./env.config.js";

function cookieExtractor(req){
    if(req && req.cookies){
        const token = req.cookies["cookieTokenUser"]
        return token;
    }
};

const registerConfig = {
    session:false,
    usernameField: "email",
    passwordField: "password",
    passReqToCallback: true
};

const loginConfig = {
    session: false,
    usernameField: "email",
    passwordField: "password"
};

async function registerCallback(req, username, password, done) {
    try{
        const newUser = await SessionsService.register(req.body);
        done(null,newUser);
    } catch(error){
        done(error, false);
    }
};

async function loginCallback(username, password, done){
    try{   
        const user = await SessionsService.login({email: username, password: password});
        if (!user){
            return done(null, false, { message:"Credenciales inválidas" });
        }; 
        const tokenUser = {
            id: user._id,
            email: user.email,
            role: user.role,
        }
        const token = generateToken(tokenUser)
        return done(null, {token, user:tokenUser});    
    } catch(error){
        done(error, false);
    }
};

export function initializePassport(){
    passport.use("register", new LocalStrategy( registerConfig, registerCallback ));
    passport.use("login", new LocalStrategy( loginConfig, loginCallback ) );
    passport.use("current", new JWTStrategy({jwtFromRequest: cookieExtractor, secretOrKey: envConfig.jwtSecret },
        async (jwt_payload, done) => {
            try {
                done(null, jwt_payload);
            } catch (error) {
                done (error, false);
            }
    }));
};