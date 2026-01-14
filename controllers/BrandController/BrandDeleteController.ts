// src/controllers/Brand/deleteBrand.ts
import { Request, Response } from "express";
import brandServices from "../../services/BrandServices";

const deleteBrand = async (req: Request, res: Response) => {
    const { id_marca, marca } = req.query;

    try {
        if (id_marca) {
            /// Delete by id ///
            await brandServices.deleteBrandById(Number(id_marca));
            return res.status(200).json({ status: "delete ok", method: "by id" });
        } else if (marca) {
            /// Delete by name ///
            await brandServices.deleteBrandByName(String(marca));
            return res.status(200).json({ status: "delete ok", method: "by name" });
        } else {
            /// Validations ///
            return res.status(400).json({
                status: "error",
                message: 'Debe proporcionar el "id" o el "nombre de la marca"',
            });
        }
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: (error as Error).message,
        });
    }
};

export default deleteBrand;
