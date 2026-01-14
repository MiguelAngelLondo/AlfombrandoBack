// Archivo: src/controllers/productControllers/getAllProducts.ts

import { Request, Response } from "express";
import productServices from "../../services/ProductServices";

const getAllProducts = async (req: Request, res: Response) => {
    // Obtener parámetros de paginación
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 6; 
    const search = req.query.search as string || ''; 

    try {
        // Llamar al servicio con los 3 parámetros
        const { products, totalCount } = await productServices.getAllProducts(page, limit, search); 

        // Establecer el encabezado X-Total-Count 
        res.setHeader('X-Total-Count', totalCount.toString());
        
        return res.status(200).json(products);
    } catch (error) {
        console.error("Error fetching all products:", error);
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};
export default getAllProducts;