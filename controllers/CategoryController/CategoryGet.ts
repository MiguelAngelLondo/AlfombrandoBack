import { Request, Response } from "express";
import CategoryServices from "../../services/CategoryServices";

const getCategories = async (req: Request, res: Response) => {
    const { id_categoria, nombre } = req.query;

    try {
        if (id_categoria) {


            /// Get by ID ///


            const admin = await CategoryServices.getCategoryById(Number(id_categoria));
            if (!admin) {
                return res.status(404).json({ status: 'not found' });
            }
            return res.status(200).json(admin);
        } else if (nombre) {


            /// Get by Name ///


            const category = await CategoryServices.getCategoryByName(String(nombre));
            if (!category) {
                return res.status(404).json({ status: 'not found' });
            }
            return res.status(200).json(category);
        } else {


            /// Validation: Missing Parameters ///
            

            return res.status(400).json({ status: 'error', message: 'Debe proporcionar id o nombre de la categoria' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
}

export default getCategories;