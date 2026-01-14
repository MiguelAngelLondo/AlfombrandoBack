import { Request, Response } from "express";
import Brand from "../../Dto/BrandDto/BrandDto";
import BrandServices from "../../services/BrandServices";

const updateBrand = async (req: Request, res: Response) => {
    const { id_marca, marca, marca_busqueda } = req.body;


            /// Validations ///


    if (!id_marca && !marca_busqueda) {
        return res.status(400).json({
            status: 'error',
            message: 'Debe proporcionar el id o la marca actual para actualizar',
        });
    }

    const brand = new Brand(marca, id_marca || 0);

    try {
        if (id_marca) {


            /// Update by ID ///


            await BrandServices.updateBrand(id_marca, brand);
            return res.status(200).json({ status: 'update ok', method: 'by id' });
        } else if (marca_busqueda) {


            /// Update by Name ///


            await BrandServices.updateBrandByName(marca_busqueda, brand);
            return res.status(200).json({ status: 'update ok', method: 'by marca' });
        }

            /// Error: Missing Parameters ///


    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: (error as Error).message,
        });
    }
};

export default updateBrand;
