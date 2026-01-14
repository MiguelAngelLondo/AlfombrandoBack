import { Request, Response } from "express";
import Category from "../../Dto/CategoryDto/CategoryDto";
import categoryServices from "../../services/CategoryServices";
import { v2 as cloudinary } from "cloudinary";

// Configuración de Cloudinary (solo si no está global)
cloudinary.config({
  cloud_name: "dsfax0bjb",
  api_key: process.env.API_KEY_CLOUDINARY,
  api_secret: process.env.API_SECRET_CLOUDINARY,
});

const updateCategory = async (req: Request, res: Response) => {
  const {
    id_categoria,
    nombre,
    descripcion,
    imagen_url,
    imagen_public_id
  } = req.body;

  if (!id_categoria) {
    return res.status(400).json({
      status: "error",
      message: "Debe proporcionar el id de la categoría",
    });
  }

  try {
    // 1. Obtener la categoría actual
    const currentCategory = await categoryServices.getCategoryById(id_categoria);

    if (!currentCategory) {
      return res
        .status(404)
        .json({ status: "error", message: "Categoría no encontrada" });
    }

    // 2. Mantener imagen actual por defecto
    let finalImagenUrl = currentCategory.imagen_url;
    let finalImagenPublicId = currentCategory.imagen_public_id;

    // 3. Si hay una nueva imagen, actualizar y borrar la anterior
    if (imagen_url && imagen_public_id) {
      if (
        imagen_public_id !== currentCategory.imagen_public_id &&
        currentCategory.imagen_public_id
      ) {
        await cloudinary.uploader.destroy(currentCategory.imagen_public_id);
      }
      finalImagenUrl = imagen_url;
      finalImagenPublicId = imagen_public_id;
    }

    // 4. Crear DTO con valores actualizados
    const category = new Category(
      nombre ?? currentCategory.nombre,
      descripcion ?? currentCategory.descripcion,
      finalImagenUrl,
      finalImagenPublicId,
      id_categoria
    );

    // 5. Guardar cambios en la BD
    await categoryServices.updateCategory(id_categoria, category);

    return res.status(200).json({ status: "update ok" });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: (error as Error).message,
    });
  }
};

export default updateCategory;