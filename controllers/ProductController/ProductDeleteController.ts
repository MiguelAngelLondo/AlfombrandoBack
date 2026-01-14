import { Request, Response } from "express";
import productServices from "../../services/ProductServices";
import { v2 as cloudinary } from "cloudinary";

// Configuración de Cloudinary (si no está global)
cloudinary.config({
  cloud_name: "dsfax0bjb",
  api_key: process.env.API_KEY_CLOUDINARY,
  api_secret: process.env.API_SECRET_CLOUDINARY,
});

const deleteProduct = async (req: Request, res: Response) => {
  const { id_producto, nombre } = req.query;

  try {
    if (id_producto) {
      const product = await productServices.getProductById(Number(id_producto));

      if (!product) {
        return res.status(404).json({ status: "error", message: "Producto no encontrado" });
      }

      // Si tiene imagen en Cloudinary → eliminarla
      if (product.imagen_public_id) {
        await cloudinary.uploader.destroy(product.imagen_public_id);
      }

      await productServices.deleteProduct(Number(id_producto));
      return res.status(200).json({ status: "delete ok", method: "by id" });

    } else if (nombre) {
      const product = await productServices.getProductByName(String(nombre));

      if (!product) {
        return res.status(404).json({ status: "error", message: "Producto no encontrado" });
      }

      if (product.imagen_public_id) {
        await cloudinary.uploader.destroy(product.imagen_public_id);
      }

      await productServices.deleteProductByName(String(nombre));
      return res.status(200).json({ status: "delete ok", method: "by name" });

    } else {
      return res.status(400).json({ status: "error", message: "Debe proporcionar id o nombre" });
    }
  } catch (error) {
    return res.status(500).json({ status: "error", message: (error as Error).message });
  }
};

export default deleteProduct;
