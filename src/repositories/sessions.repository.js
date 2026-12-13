import UsersDAO from '../dao/users.dao.js'
import { hashPassword, verifyPassword } from '../utils/hash.util.js'

class SessionsRepository{
    constructor(dao=UsersDAO){
        this.dao = dao;
    };

    async register(userData){
        const normalizedEmail = userData.email.trim().toLowerCase();

        const existingUser = await this.dao.find(normalizedEmail);
        if (existingUser){
            const error = new Error ("El email ya está registrado");
            error.statusCode = 409;
            throw error;
        };

        userData.password = await hashPassword(userData.password);
        return await this.dao.create({
            ...userData,
            email: normalizedEmail,
            role:'user'
        });
    };

    async login(userData){
        const user = await this.dao.find(userData.email);
        if (!user) {
            const error = new Error ("Credenciales inválidas");
            error.statusCode = 401;
            throw error;
        }
        const verifiedPassword = await verifyPassword(userData.password, user.password);
        if (!verifiedPassword) {
            const error = new Error ("Credenciales inválidas");
            error.statusCode = 401;
            throw error;
        }
        return user;
    }
};

export default new SessionsRepository();