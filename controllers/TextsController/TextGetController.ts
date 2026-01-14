import TextServices from "../../services/TextServices";
import TextDto from "../../Dto/TextDto/TextDto"; 
import { Request, Response } from "express";


const textGet = async (req: Request, res: Response) => {

    const {
        id_texto,
        seccion_texto,
        nombre_texto  
    } = req.query;

    // --- 1. Búsqueda por ID (Máxima Prioridad) ---
    if (id_texto) {
        const id = Number(id_texto);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({ status: 'Bad Request', message: 'El ID de texto proporcionado no es válido.' });
        }

        const text = await TextServices.getTextById(id);

        if (!text) {
            return res.status(404).json({ status: 'not found', message: `No se encontró texto con ID: ${id}` });
        }

        return res.status(200).json(text);
    }

    // 🔑 --- 2. Búsqueda por Nombre (Prioridad Alta - ANTES de la Sección) ---
    if (nombre_texto) {
        const nombre = String(nombre_texto).trim();

        if (!nombre) {
            return res.status(400).json({ status: 'Bad Request', message: 'El nombre del texto no puede estar vacío.' });
        }

        // Esta llamada usa TextRepository.getByName() con LIKE '%?%'
        const textsByName = await TextServices.getTextByName(nombre);

        if (!textsByName || textsByName.length === 0) {
            return res.status(404).json({ status: 'not found', message: `No se encontró texto con nombre: ${nombre}` });
        }

        console.log("Resultado de búsqueda por nombre:", textsByName); 
        // La búsqueda por nombre siempre devuelve un array.
        return res.status(200).json(textsByName); 
    }

    // --- 3. Búsqueda por Sección (Prioridad Baja - DESPUÉS del Nombre) ---
    if (seccion_texto) {
        const seccion = String(seccion_texto).trim();

        if (!seccion) {
            return res.status(400).json({ status: 'Bad Request', message: 'La sección de texto no puede estar vacía.' });
        }

        // Esta llamada usa TextRepository.getBySection() con LIKE '%?%'
        const texts = await TextServices.getTextBySection(seccion);

        if (!texts || texts.length === 0) {
            return res.status(404).json({ status: 'not found', message: `No se encontró texto para la sección: ${seccion}` });
        }

        // --- LÓGICA DE RESPUESTA AJUSTADA (Manejo de límites) ---
        const limit = TextDto.SECCION_LIMITS[seccion];

        if (limit === 1) {
            // Si el límite es 1, devolver el objeto único (incluso si la búsqueda fue flexible)
            return res.status(200).json(texts[0]);
        } else {
            // Si es > 1, devolver el array completo
            return res.status(200).json(texts);
        }
    }


    // --- 4. Ningún parámetro proporcionado ---
    return res.status(400).json({
        status: 'Bad Request', 
        message: 'Debe proporcionar id_texto, seccion_texto o nombre_texto en los Query Parameters de la solicitud.'
    });
}


export default textGet;