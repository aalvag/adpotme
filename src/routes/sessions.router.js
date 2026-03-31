import { Router } from 'express';
import sessionsController from '../controllers/sessions.controller.js';

const router = Router();

router.post('/register',sessionsController.register);
router.post('/login',sessionsController.login);

// ==========================================
// PRÁCTICA INTEGRADORA - PARTE 4
// ==========================================
// ENDPOINT: POST /api/sessions/logout
// ==========================================
// Este endpoint cierra la sesión del usuario:
//   1. Actualiza last_connection con la fecha/hora actual
//   2. Limpia la cookie de autenticación
// ==========================================
router.post('/logout', sessionsController.logout);

router.get('/current',sessionsController.current);
router.get('/unprotectedLogin',sessionsController.unprotectedLogin);
router.get('/unprotectedCurrent',sessionsController.unprotectedCurrent);

export default router;
