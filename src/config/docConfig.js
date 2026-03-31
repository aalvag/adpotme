import __dirname from "../utils/index.js";
import swaggerJsDoc from "swagger-jsdoc";
import path from "path";

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// CONFIGURACIÓN DE SWAGGER
// ==========================================
// Swagger nos permite documentar nuestra API de forma visual.
// La documentación se puede ver en: http://localhost:8080/api/docs
//
// Elementos que componen un módulo Swaggerizado:
//   - paths: endpoints de la API
//   - components/schemas: modelos de datos (User, Document, etc.)
//   - components/requestBodies: estructuras de los bodies de requests
//   - components/securitySchemes: autenticación (JWT Bearer)
//
// Los archivos YAML de cada módulo están en src/docs/*/
// ==========================================

const swaggerOptions = {
    definition: {
        openapi: "3.0.1",
        info: {
            title: "Documentación API Adoptme",
            version: "1.0.0",
            description: "Definición de endpoints para la API de Adoptme - Práctica Integradora"
        }
    },
    // Buscar todos los archivos .yaml dentro de src/docs/
    apis: [`${path.join(__dirname, "../docs/**/*.yaml")}`]
};

// Crear una variable que interprete las opciones
export const swaggerSpecs = swaggerJsDoc(swaggerOptions);
