import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import { swaggerSpecs } from "./config/docConfig.js";
import swaggerUi from "swagger-ui-express";
import dotenv from "dotenv";

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';

const app = express();
dotenv.config();

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// CONFIGURACIÓN DEL PUERTO
// ==========================================
// process.env.PORT: Railway (u otro hosting) nos asigna
// un puerto automáticamente. Nosotros nos acoplamos a ese puerto.
// Si no existe (ej: desarrollo local), usamos 8080 como fallback.
// ==========================================
const PORT = process.env.PORT || 8080;

// ==========================================
// CONEXIÓN A MONGODB ATLAS
// ==========================================
// IMPORTANTE: NO colocar la URL de MongoDB directamente aquí.
// Usamos variables de entorno (process.env.MONGO_URL) para
// mantener los datos sensibles fuera del código fuente.
//
// En Railway, las variables de entorno se configuran en la
// pestaña "Variables" del proyecto.
// En desarrollo local, podemos usar un archivo .env
// (aunque Railway no lo necesita).
// ==========================================
const connection = mongoose.connect(process.env.MONGO_URL);

app.use(express.json());
app.use(cookieParser());

app.use('/api/users',usersRouter);
app.use('/api/pets',petsRouter);
app.use('/api/adoptions',adoptionsRouter);
app.use('/api/sessions',sessionsRouter);

// ==========================================
// SWAGGER - Documentación de la API
// ==========================================
// Acceder a la documentación en: http://localhost:8080/api/docs
// Acá se ven todos los endpoints documentados, sus schemas,
// request bodies y responses.
// ==========================================
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.listen(PORT,()=>console.log(`Listening on ${PORT}`))
