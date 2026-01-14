import { Request, Response } from "express";
import { generateResetToken, verifyToken } from "../../Helpers/generateTokenResetPassword";
import AdminServices from "../../services/AdminServices";
import ResetPasswordDto from "../../Dto/AdminDto/AdminResetPasswordDto";
import nodemailer from "nodemailer"; 

// 1️⃣ Generar link de reseteo (Sin cambios)
export const sendResetLink = async (req: Request, res: Response) => {
  try {
    const { correo_admin } = req.body;
    if (!correo_admin) return res.status(400).json({ message: "Se requiere correo_admin" });

    const admin = await AdminServices.getAdminByEmail(correo_admin);
    if (!admin) return res.status(404).json({ message: "Admin no encontrado" });

    const token = generateResetToken(admin.id_administrador);

    return res.json({
      resetLink: `http://localhost:5173/reset-password?token=${token}`,
      token
    });
  } catch (error: any) {
    console.error("Error en sendResetLink:", error.message);
    return res.status(500).json({ message: "Error al generar el link de reset" });
  }
};

// 🚨 2️⃣ FUNCIÓN CORREGIDA: Envío de correo con Nodemailer (Configuración GMAIL) 🚨
export const sendEmailNotification = async (req: Request, res: Response) => {
  try {
    const { correo_admin, reset_link } = req.body;

    if (!correo_admin || !reset_link) {
      return res.status(400).json({ message: "Faltan parámetros de correo o link de reseteo." });
    }

    // 1. CONFIGURACIÓN DEL TRANSPORTADOR SMTP (USANDO GMAIL)
    // Usamos 'service: gmail', lo cual simplifica la configuración de host, port, etc.
    const transporter = nodemailer.createTransport({
        service: 'gmail', 
        auth: {
            // El usuario debe ser el correo de Gmail que generó la Contraseña de Aplicación.
            user: process.env.EMAIL_USER, 
            // La contraseña debe ser la Contraseña de Aplicación de 16 caracteres.
            pass: process.env.EMAIL_PASS 
        },
    });

    // 2. CONTENIDO DEL CORREO (HTML integrado)
    const mailOptions = {
        from: `"${process.env.APP_NAME || 'Administrador'}" <${process.env.EMAIL_USER}>`,
        to: correo_admin,
        subject: 'Has solicitado un cambio de contraseña',
        html: `
            <div style="font-family: system-ui, sans-serif, Arial; font-size: 14px; color: #333; padding: 20px 14px; background-color: #f5f5f5;">
              <div style="max-width: 600px; margin: auto; background-color: #fff;">
                <div style="text-align: center; background-color: #333; padding: 14px;">
                  <a style="text-decoration: none; outline: none;" href="${reset_link.replace(/\/reset-password.*/, '')}" target="_blank" rel="noopener">
                    <img style="height: 32px; vertical-align: middle;" src="cid:logo.png" alt="logo" height="32px">
                  </a>
                </div>
                <div style="padding: 14px;">
                  <h1 style="font-size: 22px; margin-bottom: 26px;">Has solicitado un cambio de contraseña</h1>
                  <p>Hemos recibido una solicitud para restablecer la contraseña de tu cuenta. Para continuar, copia y pega el siguiente enlace en tu navegador o haz clic directamente en él:</p>
                  <p>
                    <a href="${reset_link}" target="_blank" style="color:#2b7a2b; font-weight: bold;">
                      ${reset_link} 
                    </a>
                  </p>
                  <p>Este enlace expirará en 15 minutos.</p>
                  <p><strong>Importante:</strong> No compartas este enlace con nadie. Cualquier persona con acceso al link podrá cambiar la contraseña de tu cuenta.</p>
                  <p>Si no solicitaste este restablecimiento de contraseña, por favor ignora este correo o contáctanos de inmediato. Tu cuenta sigue siendo segura.</p>
                  <p>Saludos cordiales,<br> Equipo de <strong>Alfombrando</strong></p>
                </div>
              </div>
              <div style="max-width: 600px; margin: auto;">
                <p style="color: #999;">
                  Este correo fue enviado a ${correo_admin}<br>
                  Recibiste este mensaje porque estás registrado en <strong>Alfombrando</strong>.
                </p>
              </div>
            </div>
        `,
    };

    // 3. ENVÍO DEL CORREO
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ message: "Correo de recuperación enviado exitosamente." });

  } catch (error: any) {
    console.error("Error al enviar el correo con Nodemailer (Gmail):", error);
    // Mensaje de error ajustado para guiar al usuario a revisar las credenciales de Gmail.
    return res.status(500).json({ 
        message: "Error al enviar el correo de recuperación. Revisa la Contraseña de Aplicación de Gmail en el .env.",
        error: error.message || "Error de servicio de correo" 
    });
  }
};


// 3️⃣ Cambiar contraseña (Sin cambios)
export const resetPassword = async (req: Request, res: Response) => {
  try {
    const dto = new ResetPasswordDto(req.body.token, req.body.newPassword);
    const { valid, payload } = verifyToken(dto.token);

    if (!valid || !payload) return res.status(401).json({ message: "Token inválido o expirado" });

    const { userId } = payload as { userId: number };
    await AdminServices.resetPassword(userId, dto.newPassword);

    return res.json({ message: "Contraseña actualizada correctamente" });
  } catch (error: any) {
    console.error("Error en resetPassword:", error.message);
    return res.status(400).json({ message: error.message || "Error al actualizar la contraseña" });
  }
};
