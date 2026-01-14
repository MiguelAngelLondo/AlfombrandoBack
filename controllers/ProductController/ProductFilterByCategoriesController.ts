import { Request, Response } from "express";
import productServices from "../../services/ProductServices";

const getProductFilterByCategories = async (req: Request, res: Response) => {
    const nombre = req.query.nombre as string;
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 12;

    if (!nombre) {
        return res.status(400).json({
            status: "error",
            message: "El nombre de la categoría es obligatorio."
        });
    }

    try {
        // Lógica nueva → obtener productos por nombre de categoría
        const { products, totalCount } = await productServices.getProductCategoryByName(
            nombre,
            page,
            limit
        );

        // Paginación
        res.setHeader("X-Total-Count", totalCount.toString());

        return res.status(200).json(products);

    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({
            status: "error",
            message: (error as Error).message
        });
    }
};

export default getProductFilterByCategories;
