import _express from "express";
import * as cnotificacion from "../controllers/notificacion.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js"; // Middleware de seguridad de la clase

const router = _express.Router();

// Rutas blindadas bajo token según la rúbrica 
router.post('/', authMiddleware(), cnotificacion.create);
router.post('/pago-qr', authMiddleware(), cnotificacion.pagoQR);

export default router;
