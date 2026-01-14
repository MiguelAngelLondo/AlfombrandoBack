import { Request, Response } from 'express';
import TextServices from '../../services/TextServices';
import TextDto from '../../Dto/TextDto/TextDto';


export const textGetAll = async (req: Request, res: Response): Promise<void> => {
    try {
        const texts = await TextServices.getAllTexts();
        res.status(200).json(texts);
    } catch (error) {
        console.error("Error al obtener todos los textos:", error);
        res.status(500).json({ message: "Error interno del servidor al obtener todos los textos." });
    }
};

export default textGetAll;