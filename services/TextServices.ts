import TextRepository from "../repositories/TextRepository";
import TextDto from "../Dto/TextDto/TextDto";

// Definición de tipos
type TextResult = {
    id_texto: number;
    seccion_texto: string;
    nombre_texto: string;
    contenido_texto: string;
    orden_texto: number | null;
};
type TextResultArray = TextResult[];


class TextServices {

    static async addText(text: TextDto) {

        const limit = TextDto.SECCION_LIMITS[text.seccion_texto];
        
        if (limit !== undefined && limit > 0) {
            
            const currentCount = await TextRepository.countTextsBySection(text.seccion_texto);

            if (currentCount >= limit) {
                throw new Error(`Límite de registros alcanzado para la sección '${text.seccion_texto}'. Máximo permitido: ${limit}`);
            }
        }
        
        return await TextRepository.add(text);
    }

    // ✅ Obtiene todos los textos
    static async getAllTexts(): Promise<TextResultArray> {
        return await TextRepository.getAll() as TextResultArray;
    }

    // ✅ Usa TextRepository.getBySection (implementado con LIKE)
    static async getTextBySection(section: string): Promise<TextResultArray> {
        return await TextRepository.getBySection(section) as TextResultArray;
    }

    static async getTextById(id: number): Promise<TextResult | null> {
        const rows = await TextRepository.getById(id) as TextResultArray;
        if (rows.length > 0) {
            return rows[0];
        }
        return null; 
    }

    // ✅ Usa TextRepository.getByName (implementado con LIKE)
    static async getTextByName(name: string): Promise<TextResultArray> {
        return await TextRepository.getByName(name) as TextResultArray;
    }

    static async updateText(id: number, data: Partial<TextResult>): Promise<number> {

        // 1. Limpieza de datos (Remueve claves con valor undefined)
        const filteredData: Partial<TextResult> = Object.keys(data).reduce((acc, key) => {
            if (data[key as keyof Partial<TextResult>] !== undefined) {
                acc[key as keyof Partial<TextResult>] = data[key as keyof Partial<TextResult>] as any;
            }
            return acc;
        }, {} as Partial<TextResult>);

        if (Object.keys(filteredData).length === 0) {
            throw new Error("No se proporcionaron datos válidos para actualizar."); 
        }

        // 2. VALIDACIÓN DE LÍMITE AL CAMBIAR DE SECCIÓN
        if (filteredData.seccion_texto) {
            
            const currentText = await TextServices.getTextById(id); 
            
            if (!currentText) {
                 throw new Error(`Texto con ID ${id} no encontrado.`);
            }

            const newSection = filteredData.seccion_texto;
            const oldSection = currentText.seccion_texto;

            // Solo verificamos si la sección está siendo cambiada
            if (newSection !== oldSection) {
                
                const limit = TextDto.SECCION_LIMITS[newSection];

                // Si la nueva sección tiene un límite definido (> 0)
                if (limit !== undefined && limit > 0) {
                    
                    // ✅ Contamos excluyendo el texto actual.
                    const currentCountInNewSection = await TextRepository.countTextsBySectionExcludingId(newSection, id);

                    if (currentCountInNewSection >= limit) {
                        throw new Error(`No se puede mover el texto a '${newSection}'. La sección ya está llena con ${currentCountInNewSection} de ${limit} registros.`);
                    }
                }
            }
        }
        
        // 3. Ejecutar la actualización
        return await TextRepository.update(id, filteredData);
    }

    // Pendiente de implementar el delete
}

export default TextServices;