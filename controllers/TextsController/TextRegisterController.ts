import { Request, Response } from "express";
import TextServices from '../../services/TextServices';
import Text from "../../Dto/TextDto/TextDto";

const TextRegisterWelcomeController = async (req: Request, res: Response) => {

    const {
        seccion_texto,
        nombre_texto,
        contenido_texto,
        orden_texto
    } = req.body;

    try {
        const text = new Text(
            seccion_texto,
            nombre_texto,
            contenido_texto,
            orden_texto
        );

        await TextServices.addText(text);

        return res.status(201).json({ status: 'Texto registrado correctamente' });
    } catch (error) {
        // Usamos 400 (Bad Request) para errores de validación (como exceder el límite)
        return res.status(400).json({ 
            status: 'error',
            message: (error as Error).message
        });
    }
}

export default TextRegisterWelcomeController;