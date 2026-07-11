import { User } from '../models/user.models.js';
import bcrypt from 'bcryptjs';
import { createAccesToken } from "../libs/jwt.js";
import jwt from 'jsonwebtoken';
import { TOKEN_SECRET } from '../config.js';
import { AppError } from '../libs/errors.js';

export const registerUser = async ({ user, mail, password }) => {
    const userFound = await User.findOne({ mail });
    if (userFound) throw new AppError("El correo ya está en uso", 400);
    
    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = new User({ user, mail, password: passwordHash });
    const nuevoUser = await newUser.save();
    const token = await createAccesToken({ id: nuevoUser._id });
    
    return { user: nuevoUser, token };
}

export const loginUser = async ({ mail, password }) => {
    const userFound = await User.findOne({ mail });
    if (!userFound) throw new AppError("Usuario no encontrado", 400);
    
    const isMatch = await bcrypt.compare(password, userFound.password);
    if (!isMatch) throw new AppError("Contraseña incorrecta", 401);
    
    const token = await createAccesToken({ id: userFound._id });
    
    return { user: userFound, token };
}

export const verifyToken = async (token) => {
    if (!token) throw new AppError("Token no encontrado", 400);
    
    return new Promise((resolve, reject) => {
        jwt.verify(token, TOKEN_SECRET, async (err, decoded) => {
            if (err) return reject(new AppError("Token inválido", 401));
            
            const userFound = await User.findById(decoded.id);
            if (!userFound) return reject(new AppError("Usuario no encontrado", 404));
            
            resolve(userFound);
        });
    });
}
