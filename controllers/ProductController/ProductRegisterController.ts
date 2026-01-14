import { Request, Response } from "express";
import Product from "../../Dto/ProductDto/ProductDto";
import productServices from "../../services/ProductServices";

const register = async (req: Request, res: Response) => {

    const {
        nombre,
        descripcion,
        imagen_url,
        imagen_public_id, 
        id_categoria,
        presentacion_tipo,
        presentacion_valor,
        id_marca
        
    } = req.body;


    try {
        const product = new Product(
            0,
            nombre,
            descripcion,
            imagen_url,
            imagen_public_id, 
            parseInt(id_categoria),
            presentacion_tipo,
            presentacion_valor,
            parseInt(id_marca)
        );
        product.producto_base_sku = nombre; 
        await productServices.addProduct(product);

        /// Success ///
        return res.status(201).json({ status: 'register ok', message: `Producto ${nombre} registrado exitosamente.` });
    } catch (error) {
        // Mejorar el manejo de errores para loggear el problema
        console.error("Error al registrar producto:", error);
        return res.status(500).json({
            status: 'error',
            message: "Error interno al procesar el registro.",
            detail: (error as Error).message

        });
    }
};

export default register;