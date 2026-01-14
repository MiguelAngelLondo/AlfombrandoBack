// src/controllers/Admin/getAdmin.ts
import { Request, Response } from "express";
import AdminServices from "../../services/AdminServices";

const getAdmin = async (req: Request, res: Response) => {
  const { id_administrador, correo_admin } = req.query;

  try {
    // Validación inicial
    if (!id_administrador && !correo_admin) {
      return res.status(400).json({
        success: false,
        message: "Por favor, proporciona un ID o un correo para buscar el administrador."
      });
    }

    if (id_administrador) {
      // Buscar por ID
      if (isNaN(Number(id_administrador)) || Number(id_administrador) <= 0) {
        return res.status(400).json({
          success: false,
          message: "El ID proporcionado no es válido."
        });
      }

      const admin = await AdminServices.getAdminById(Number(id_administrador));
      if (!admin) {
        return res.status(404).json({
          success: false,
          message: `No se encontró ningún administrador con ID ${id_administrador}.`
        });
      }

      return res.status(200).json({
        success: true,
        message: "Administrador encontrado con éxito.",
        data: admin
      });
    }

    if (correo_admin) {
      // Validación básica del correo
      const correoStr = String(correo_admin).trim();
      if (!correoStr.includes("@")) {
        return res.status(400).json({
          success: false,
          message: "El correo proporcionado no es válido."
        });
      }

      const admins = await AdminServices.searchAdminsByEmail(correoStr);
      if (!admins || admins.length === 0) {
        return res.status(404).json({
          success: false,
          message: `No se encontró ningún administrador con el correo "${correoStr}".`
        });
      }

      return res.status(200).json({
        success: true,
        message: `Se encontraron ${admins.length} administrador(es) con el correo "${correoStr}".`,
        data: admins
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Ocurrió un error al buscar el administrador: " + (error as Error).message
    });
  }
};

export default getAdmin;
