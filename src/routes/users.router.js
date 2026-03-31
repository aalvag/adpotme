import { Router } from 'express';
import usersController from '../controllers/users.controller.js';
import uploader from '../utils/uploader.js';

const router = Router();

router.get('/',usersController.getAllUsers);

router.get('/:uid',usersController.getUser);
router.put('/:uid',usersController.updateUser);
router.delete('/:uid',usersController.deleteUser);

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// ENDPOINT: POST /api/users/:uid/documents
// ==========================================
// Este endpoint permite subir uno o múltiples archivos
// y actualizar el atributo "documents" del usuario.
//
// Usamos el middleware de multer:
//   - uploader.array('document') acepta múltiples archivos
//     con el fieldname "document" en el form-data
//
// El middleware de multer guarda los archivos en la carpeta
// "public/documents" (configurado en utils/uploader.js)
// según el fieldname "document".
//
// Ejemplo de uso con Postman/cURL:
//   POST /api/users/abc123/documents
//   Content-Type: multipart/form-data
//   Body: field "document" con uno o más archivos
// ==========================================
router.post('/:uid/documents', uploader.array('document'), usersController.uploadDocuments);


export default router;
