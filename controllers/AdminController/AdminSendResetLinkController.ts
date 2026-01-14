import { Request, Response } from "express";
import { generateResetToken } from "../../Helpers/generateTokenResetPassword";

const sendResetLink = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "Se requiere el userId" });
    }

    // Generamos token
    const token = generateResetToken(userId);

    // En un proyecto real, aquí enviarías el token por correo
    // Ahora simplemente lo devolvemos en la respuesta
    return res.json({
      message: "Token de reseteo generado correctamente",
      token,
    });
  } catch (error: any) {
    console.error("Error en sendResetLink:", error.message);
    return res.status(500).json({ message: "Error al generar el token" });
  }
};

export default sendResetLink;
