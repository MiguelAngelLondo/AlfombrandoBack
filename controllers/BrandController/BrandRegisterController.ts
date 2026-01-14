import { Request, Response } from "express";
import BrandServices from '../../services/BrandServices';
import Brand from "../../Dto/BrandDto/BrandDto";

const BrandRegisterController = async (req: Request, res: Response) => {
    const { marca } = req.body;

    try {
        

        /// Validations ///


        if (!marca) {
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar la marca' });
        }


        /// Create Brand ///  


        const brand = new Brand(marca);
        const createbrand = await BrandServices.addBrand(brand);


        /// Success ///


        return res.status(201).json({ status: 'Marca registrada correctamente', data: createbrand });
    } catch (error) {


        /// Error Handling ///


        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
};

export default BrandRegisterController;
