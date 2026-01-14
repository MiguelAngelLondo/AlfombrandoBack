// routes/Admins/AdminResetPassword.ts
import express from "express";
import { sendResetLink, resetPassword, sendEmailNotification } from "../../controllers/AdminController/AdminResetPasswordController"; 

const router = express.Router();

// POST /AdminResetPassword/send-reset-link (Genera el token)
router.post("/send-reset-link", sendResetLink);

// NUEVA RUTA: Envía el email desde el backend
router.post("/send-email-notification", sendEmailNotification); 

// POST /AdminResetPassword/reset-password (Actualiza la clave)
router.post("/reset-password", resetPassword);

export default router;