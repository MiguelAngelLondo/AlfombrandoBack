import { Request, Response } from "express";
import BrandServices from "../../services/BrandServices";

const getBrands = async (req: Request, res: Response) => {
    const { id_marca, marca } = req.query;

    try {
        if (id_marca) {
            /// Get by ID ///
            const brand = await BrandServices.getBrandById(Number(id_marca));
            if (!brand) {
                return res.status(404).json({ status: 'not found' });
            }
            return res.status(200).json(brand);
        } else if (marca) {
            /// Get by Name (LIKE, múltiples resultados) ///
            const brands = await BrandServices.getBrandByName(String(marca));

            if (!brands || brands.length === 0) {
                return res.status(404).json({ status: 'not found' });
            }

            return res.status(200).json(brands);
        } else {
            /// Error: Missing Parameters ///
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar id o marca' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};

export default getBrands;
    