import { Request, Response } from "express";
import categoryServices from "../../services/CategoryServices";
import { v2 as cloudinary } from "cloudinary";

// Configuración de Cloudinary (si no está global)
cloudinary.config({
  cloud_name: "dsfax0bjb",
  api_key: process.env.API_KEY_CLOUDINARY,
  api_secret: process.env.API_SECRET_CLOUDINARY,
});

const deleteCategory = async (req: Request, res: Response) => {
  const { id_categoria, nombre } = req.query;

  try {
    if (id_categoria) {
      const category = await categoryServices.getCategoryById(Number(id_categoria));
      if (!category) {
        return res.status(404).json({ status: "error", message: "Categoría no encontrada" });
      }
      if (category.imagen_public_id) {
        await cloudinary.uploader.destroy(category.imagen_public_id);
      }
      await categoryServices.deleteCategoryById(Number(id_categoria));
      return res.status(200).json({ status: "delete ok", method: "by id" });
    } else if (nombre) {
      const category = await categoryServices.getCategoryByName(String(nombre));
      if (!category) {
        return res.status(404).json({ status: "error", message: "Categoría no encontrada" });
      }
      if (category.imagen_public_id) {
        await cloudinary.uploader.destroy(category.imagen_public_id);
      }
      await categoryServices.deleteCategoryByName(String(nombre));
      return res.status(200).json({ status: "delete ok", method: "by name" });
    } else {
      return res.status(400).json({ status: "error", message: "Debe proporcionar id o nombre" });
    }
  } catch (error) {
    return res.status(500).json({ status: "error", message: (error as Error).message });
  }
};

export default deleteCategory;