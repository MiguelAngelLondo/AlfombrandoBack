import db from '../config/config-db';
import Text from '../Dto/TextDto/TextDto';

// Definición de tipo para el resultado de actualización
type TextResultPartial = {
    id_texto?: number;
    seccion_texto?: string;
    nombre_texto?: string;
    contenido_texto?: string;
    orden_texto?: number | null;
};

class TextRepository {

    static async add(text: Text) {
        if (!text.seccion_texto || !text.nombre_texto || !text.contenido_texto) {
            throw new Error("Todos los campos son obligatorios");
        }

        const sql = `
            INSERT INTO textos 
            (seccion_texto, nombre_texto, contenido_texto, orden_texto) 
            VALUES (?, ?, ?, ?)
        `;
        const values = [
            text.seccion_texto,
            text.nombre_texto,
            text.contenido_texto,
            text.orden_texto
        ];

        return db.execute(sql, values);
    }
    
    // ✅ Obtener todos los registros de textos
    static async getAll() {
        const sql = `SELECT * FROM textos ORDER BY seccion_texto, orden_texto`;
        const [rows] = await db.execute(sql);
        return rows;
    }

    static async countTextsBySection(section: string): Promise<number> {
        const sql = `SELECT COUNT(*) AS count FROM textos WHERE seccion_texto = ?`;
        const [rows] = await db.execute(sql, [section]);
        const countResult = rows as { count: number }[];
        return countResult[0].count;
    }
    
    // Función para validación de update
    static async countTextsBySectionExcludingId(section: string, excludeId: number): Promise<number> {
        const sql = `SELECT COUNT(*) AS count FROM textos WHERE seccion_texto = ? AND id_texto != ?`;
        const [rows] = await db.execute(sql, [section, excludeId]);
        const countResult = rows as { count: number }[];
        return countResult[0].count;
    }

    /**
     * Busca textos por sección (flexible con LIKE).
     */
    static async getBySection(section: string) {
        if (!section) {
            return [];
        }
        
        const sql = `
            SELECT * FROM textos 
            WHERE LOWER(seccion_texto) LIKE LOWER(?) 
            ORDER BY orden_texto
        `;
        
        const partialMatch = `%${section}%`;
        const [rows] = await db.execute(sql, [partialMatch]);
        return rows;
    }

    /**
     * Busca textos por nombre de texto (flexible con LIKE).
     */
    static async getByName(name: string) {
        if (!name) {
            return [];
        }

        const sql = `
            SELECT * FROM textos 
            WHERE LOWER(nombre_texto) LIKE LOWER(?) 
            ORDER BY seccion_texto, orden_texto
        `;

        const partialMatch = `%${name}%`;
        const [rows] = await db.execute(sql, [partialMatch]);
        return rows;
    }
    
    static async getById(id: number) {
        const sql = `SELECT * FROM textos WHERE id_texto = ?`;
        const [rows] = await db.execute(sql, [id]);
        return rows;
    }
    
     static async update(id: number, data: Partial<TextResultPartial>): Promise<number> {
        
        const fields = Object.keys(data);
        const values = Object.values(data);

        
        const setClauses = fields.map(field => `${field} = ?`).join(', ');

        const sql = `UPDATE textos SET ${setClauses} WHERE id_texto = ?`;
        
        
        const finalValues = [...values, id];

        const [result] = await db.execute(sql, finalValues);
        
        const updateResult = result as { affectedRows: number };
        return updateResult.affectedRows;
    }
}

export default TextRepository;