import { Request, Response } from "express";
import Product from "../../Dto/ProductDto/ProductDto";
import productServices from "../../services/ProductServices";
import { v2 as cloudinary } from "cloudinary";

// Configuración de Cloudinary (solo si no está global)
cloudinary.config({
  cloud_name: "dsfax0bjb",
  api_key: process.env.API_KEY_CLOUDINARY,
  api_secret: process.env.API_SECRET_CLOUDINARY,
});

const updateProduct = async (req: Request, res: Response) => {
  const {
    id_producto,
    nombre,
    descripcion,
    producto_base_sku, // 🌟 YA LO ESTÁS RECIBIENDO DE REQ.BODY
    imagen_url,
    imagen_public_id,
    id_categoria,
    presentacion_tipo,
    presentacion_valor,
    marca_id, // NOTA: En el DTO es id_marca, lo renombramos aquí para mayor claridad
  } = req.body;

  const id_marca = marca_id; // Unificamos el nombre de la variable para el DTO

  if (!id_producto) {
    return res.status(400).json({
      status: "error",
      message: "Debe proporcionar el id del producto",
    });
  }

  try {
    // 1. Obtener el producto actual
    // NOTA: Asegúrate que getProductById en ProductServices.ts ya usa getById en el repo
    const currentProduct = await productServices.getProductById(id_producto); 

    if (!currentProduct) {
      return res
        .status(404)
        .json({ status: "error", message: "Producto no encontrado" });
    }

    // 2. Mantener imagen actual por defecto (Lógica de Cloudinary OK)
    let finalImagenUrl = currentProduct.imagen_url;
    let finalImagenPublicId = currentProduct.imagen_public_id;

    // 3. Si hay una nueva imagen, actualizar y borrar la anterior (Lógica OK)
    if (imagen_url && imagen_public_id) {
      if (
        imagen_public_id !== currentProduct.imagen_public_id &&
        currentProduct.imagen_public_id
      ) {
        await cloudinary.uploader.destroy(currentProduct.imagen_public_id);
      }
      finalImagenUrl = imagen_url;
      finalImagenPublicId = imagen_public_id;
    }

    const finalProductoBaseSku = 
        producto_base_sku ?? currentProduct.producto_base_sku;


    const product = new Product(
      id_producto,
      nombre ?? currentProduct.nombre,
      descripcion ?? currentProduct.descripcion,
      finalImagenUrl,
      finalImagenPublicId,
      id_categoria ?? currentProduct.id_categoria,
      presentacion_tipo ?? currentProduct.presentacion_tipo,
      presentacion_valor ?? currentProduct.presentacion_valor,
      id_marca ?? currentProduct.id_marca, // Usamos la variable unificada
      finalProductoBaseSku 
    );

    // 5. Guardar cambios en la BD
    await productServices.updateProduct(id_producto, product);

    return res.status(200).json({ status: "update ok" });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    return res.status(500).json({
      status: "error",
      message: (error as Error).message,
    });
  }
};

export default updateProduct;