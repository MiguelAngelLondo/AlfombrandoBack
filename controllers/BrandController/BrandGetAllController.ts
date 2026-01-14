import { Request, Response } from "express";
import BrandServices from "../../services/BrandServices";

const getAllBrands = async (req: Request, res: Response) => {

    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const search = req.query.search as string || '';

    try {
        
        const {brands, totalCount} = await BrandServices.getAllBrands(page, limit, search);
        
        res.setHeader('X-Total-Count', totalCount.toString());
        
        // 2. Devolver 'brands' en la respuesta
        return res.status(200).json(brands); 
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};

export default getAllBrands;