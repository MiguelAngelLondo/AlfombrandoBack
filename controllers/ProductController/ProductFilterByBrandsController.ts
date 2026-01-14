import { Request, Response } from "express";
import productServices from "../../services/ProductServices";

const getProductsByBrands = async (req: Request, res: Response) => {

     const BrandId = parseInt(req.query.id_categoria as string, 10);
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 12;


    const id_marca = req.query.id_marca ? Number(req.query.id_marca) : undefined;
    const nombre_marca = req.query.nombre_marca?.toString();

    /// Validations ///

    if (!id_marca && !nombre_marca) {
        return res.status(400).json({
            status: "error",
            message: "Debe proporcionar un id_marca o nombre_marca válido",
        });
    }

    try {

        let productos;

        if (id_marca) {


            /// Get by ID ///
            productos = await productServices.getProductByBrandId(id_marca);
        } else if (nombre_marca) {
            /// Get by Name ///
            productos = await productServices.getProductByBrandName(nombre_marca);
        }


            /// Error: No Products Found ///


        if (!productos || productos.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No se encontraron productos para esta marca",
            });
        }


            /// Success: Products Found ///


        return res.status(200).json(productos);
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: (error as Error).message,
        });
    }
};

export default getProductsByBrands;