import { Request, Response } from "express";
import TextServices from "../../services/TextServices";
import TextDto from "../../Dto/TextDto/TextDto";

const TextUpdateController = async (req: Request, res: Response) => {

    // 1. Obtener ID del cuerpo de la solicitud (obligatorio para saber qué actualizar)
    const id_texto = Number(req.body.id_texto);

    // Obtener los datos a actualizar (pueden ser parciales)
    const {
        seccion_texto,
        nombre_texto,
        contenido_texto,
        orden_texto
    } = req.body;

    // 2. Validación de ID
    if (isNaN(id_texto) || id_texto <= 0) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'Se requiere un ID de texto válido para la actualización.' 
        });
    }

    // 3. Objeto de datos a actualizar
    const updateData = {
        seccion_texto,
        nombre_texto,
        contenido_texto,
        orden_texto
    };

    // 🚨 NUEVA VALIDACIÓN: Verificar si al menos un campo de contenido se proporcionó
    // Filtramos los campos que no sean undefined
    const hasUpdateData = Object.values(updateData).some(value => value !== undefined);

    if (!hasUpdateData) {
         return res.status(400).json({ 
            status: 'error', 
            message: 'Debe proporcionar al menos un campo (seccion_texto, nombre_texto, contenido_texto u orden_texto) para actualizar.' 
        });
    }

    try {
        // 4. Llamar al servicio para actualizar los datos
        // El servicio se encargará de la limpieza final de undefined/nulls en data
        const result = await TextServices.updateText(id_texto, updateData);

        if (result === 0) {
            return res.status(404).json({
                status: 'error',
                message: `No se encontró texto con ID ${id_texto} para actualizar.`
            });
        }

        return res.status(200).json({ 
            status: 'ok', 
            message: `Texto con ID ${id_texto} actualizado correctamente.`,
            affectedRows: result 
        });

    } catch (error) {
        // Manejo de errores de validación, DB, etc.
        return res.status(400).json({
            status: 'error',
            message: (error as Error).message || 'Error desconocido al actualizar el texto.'
        });
    }
}

export default TextUpdateController;