import { Request, Response } from "express";
import productServices from "../../services/ProductServices";

const getProduct = async (req: Request, res: Response) => {
    const { id_producto, nombre } = req.query;

    try {
        if (id_producto) {


            /// Get by ID ///


            const product = await productServices.getProductById(Number(id_producto));
            if (!product) {
                return res.status(404).json({ status: 'not found' });
            }
            return res.status(200).json(product);
        } else if (nombre) {


            /// Get by Name ///


            const product = await productServices.getProductByName(String(nombre));
            if (!product) {
                return res.status(404).json({ status: 'not found' });
            }
            return res.status(200).json(product);
            

            /// Error: Missing Parameters ///


        } else {
            return res.status(400).json({ status: 'error', message: 'Debe proporcionar id o nombre' });
        }
    } catch (error) {
        return res.status(500).json({ status: 'error', message: (error as Error).message });
    }
}

export default getProduct;