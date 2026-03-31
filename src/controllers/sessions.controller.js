import { usersService } from "../services/index.js";
import { createHash, passwordValidation } from "../utils/index.js";
import jwt from 'jsonwebtoken';
import UserDTO from '../dto/User.dto.js';

const register = async (req, res) => {
    try {
        const { first_name, last_name, email, password } = req.body;
        if (!first_name || !last_name || !email || !password) return res.status(400).send({ status: "error", error: "Incomplete values" });
        const exists = await usersService.getUserByEmail(email);
        if (exists) return res.status(400).send({ status: "error", error: "User already exists" });
        const hashedPassword = await createHash(password);
        const user = {
            first_name,
            last_name,
            email,
            password: hashedPassword
        }
        let result = await usersService.create(user);
        console.log(result);
        res.send({ status: "success", payload: result._id });
    } catch (error) {
        res.status(500).send({ status: "error", error: error.message });
    }
}

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// LOGIN - Actualización de last_connection
// ==========================================
// Cuando el usuario hace login, actualizamos el campo
// "last_connection" con la fecha y hora actual.
// Esto nos permite saber cuándo fue la última vez que
// el usuario accedió al sistema.
// ==========================================
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ status: "error", error: "Incomplete values" });
    const user = await usersService.getUserByEmail(email);
    if(!user) return res.status(404).send({status:"error",error:"User doesn't exist"});
    const isValidPassword = await passwordValidation(user,password);
    if(!isValidPassword) return res.status(400).send({status:"error",error:"Incorrect password"});

    // Actualizar last_connection al momento del login
    await usersService.update(user._id, { last_connection: new Date() });

    const userDto = UserDTO.getUserTokenFrom(user);
    const token = jwt.sign(userDto,'tokenSecretJWT',{expiresIn:"1h"});
    res.cookie('coderCookie',token,{maxAge:3600000}).send({status:"success",message:"Logged in"})
}

// ==========================================
// LOGOUT - Actualización de last_connection
// ==========================================
// Cuando el usuario hace logout, también actualizamos
// "last_connection" para registrar el momento de salida
// y limpiamos la cookie de autenticación.
// ==========================================
const logout = async (req, res) => {
    try {
        // Obtener el token de la cookie
        const cookie = req.cookies['coderCookie'];

        if (cookie) {
            // Decodificar el token para obtener el email del usuario
            const decoded = jwt.verify(cookie, 'tokenSecretJWT');
            const user = await usersService.getUserByEmail(decoded.email);

            if (user) {
                // Actualizar last_connection al momento del logout
                await usersService.update(user._id, { last_connection: new Date() });
            }
        }

        // Limpiar la cookie
        res.clearCookie('coderCookie');
        res.send({ status: "success", message: "Logged out" });
    } catch (error) {
        res.clearCookie('coderCookie');
        res.send({ status: "success", message: "Logged out" });
    }
}

const current = async(req,res) =>{
    const cookie = req.cookies['coderCookie']
    const user = jwt.verify(cookie,'tokenSecretJWT');
    if(user)
        return res.send({status:"success",payload:user})
}

const unprotectedLogin  = async(req,res) =>{
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).send({ status: "error", error: "Incomplete values" });
    const user = await usersService.getUserByEmail(email);
    if(!user) return res.status(404).send({status:"error",error:"User doesn't exist"});
    const isValidPassword = await passwordValidation(user,password);
    if(!isValidPassword) return res.status(400).send({status:"error",error:"Incorrect password"});

    // Actualizar last_connection también en unprotected login
    await usersService.update(user._id, { last_connection: new Date() });

    const token = jwt.sign(user,'tokenSecretJWT',{expiresIn:"1h"});
    res.cookie('unprotectedCookie',token,{maxAge:3600000}).send({status:"success",message:"Unprotected Logged in"})
}
const unprotectedCurrent = async(req,res)=>{
    const cookie = req.cookies['unprotectedCookie']
    const user = jwt.verify(cookie,'tokenSecretJWT');
    if(user)
        return res.send({status:"success",payload:user})
}
export default {
    current,
    login,
    logout,         // <-- Nuevo endpoint de logout
    register,
    unprotectedLogin,
    unprotectedCurrent
}
